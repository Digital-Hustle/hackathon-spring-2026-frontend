"""Render compiled frontend against a synthetic in-memory Gateway (not live AI).

Build with npm run build, then run: python tests/mvp-ui-smoke.py
Requires Python Playwright/Chromium. Set CHROME_EXECUTABLE for a local Chrome binary.
Optionally set NGINX_EXECUTABLE to exercise the production Nginx config instead
of Vite preview, using a local port and a fixture upstream.
"""
from contextlib import contextmanager, suppress
import io
import json
import os
from pathlib import Path
import socket
import subprocess
import threading
import tempfile
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit
from urllib.request import urlopen
import wave
from playwright.sync_api import sync_playwright


class FixtureGateway(BaseHTTPRequestHandler):
    refresh_calls = 0
    workspace = {"id": "workspace-1", "title": "Проверка MVP", "cardType": "TEXT"}
    user = {"id": "owner", "username": "demo-user", "accessToken": "demo", "refreshToken": "demo"}
    documents = []
    first_document_poll = True
    messages = []
    notes = []
    audio = None

    def log_message(self, *_):
        pass

    def reply(self, body, status=200, content_type="application/json"):
        raw = json.dumps(body).encode() if content_type == "application/json" else body
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        if raw:
            with suppress(BrokenPipeError, ConnectionResetError):
                self.wfile.write(raw)

    def serve(self):
        path = urlsplit(self.path).path
        method = self.command
        state = type(self)
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length else b""
        fixture_route = "/workspace/api/v1/workspaces"
        workspace = fixture_route + "/workspace-1"

        if path == "/auth/api/v1/auth/login" and method == "POST":
            assert json.loads(raw)["username"] == "demo-user"
            return self.reply(self.user)
        if path == "/auth/api/v1/auth/refresh" and method == "POST":
            state.refresh_calls += 1
            if raw != b"demo":
                return self.reply({}, 401)
            return self.reply(self.user)
        if path == "/profile/api/v1/profile/owner":
            return self.reply({"profileId": "owner", "name": "Demo", "surname": "User", "dateOfBirth": None})
        if path.startswith("/profile/api/"):
            return self.reply({"message": "Profile not found"}, 404)
        if path == fixture_route:
            if method == "POST":
                return self.reply(self.workspace, 201)
            return self.reply({"workspacesPage": {"content": [], "totalElements": 0, "number": 0, "size": 20}})
        if path == workspace:
            return self.reply(self.workspace)
        if path == workspace + "/documents":
            if method == "POST":
                assert "multipart/form-data; boundary=" in self.headers.get("Content-Type", "")
                assert b"mvp-fixture.txt" in raw
                source = {"id": "source-1", "originalName": "mvp-fixture.txt", "isActive": True,
                          "contentType": "text/plain", "size": len(raw), "workspaceId": "workspace-1",
                          "status": "PENDING", "createdAt": "2026-01-01T00:00:00"}
                state.documents.append(source)
                return self.reply(source, 202)
            if state.documents and state.first_document_poll:
                state.first_document_poll = False
            elif state.documents:
                state.documents[0]["status"] = "PROCESSED"
            return self.reply({"documents": state.documents})
        if path == workspace + "/chat":
            if method == "POST":
                question = {"content": json.loads(raw)["content"], "ownedByUser": True}
                answer = {"content": "Проверочный ответ от подставного Gateway", "ownedByUser": False}
                state.messages[:0] = [answer, question]  # Match newest-first Java paging.
                return self.reply(question)
            return self.reply({"messages": {"content": state.messages, "totalElements": len(state.messages), "number": 0, "size": 10}})
        if path == workspace + "/note":
            if method == "POST":
                note = json.loads(raw) | {"id": "note-1", "workspaceId": "workspace-1"}
                state.notes.append(note)
                return self.reply(note, 201)
            return self.reply(state.notes)
        if path == workspace + "/note/note-1":
            if method == "PUT":
                state.notes[0].update(json.loads(raw))
            return self.reply(state.notes[0])
        if path == "/workspace-processor/api/v1/audio" and method == "POST":
            assert json.loads(raw)["workspaceId"] == "workspace-1"
            state.audio = {"url": "/api/fixture-sound.wav", "duration": 2}
            return self.reply(state.audio)
        if path == "/workspace-processor/api/v1/audio/workspace-1":
            return self.reply(state.audio, 200) if state.audio else self.reply({}, 404)
        if path == "/fixture-sound.wav":
            wav = io.BytesIO()
            with wave.open(wav, "wb") as w:
                w.setparams((1, 2, 8000, 0, "NONE", "not compressed"))
                w.writeframes(bytes(32000))
            return self.reply(wav.getvalue(), content_type="audio/wav")
        return self.reply({"error": f"Unexpected {method} {path}"}, 404)

    do_GET = do_POST = do_PUT = serve


@contextmanager
def serve_frontend(root, port, upstream):
    target = f"http://127.0.0.1:{port}"
    server_env = os.environ | {"API_PROXY_TARGET": upstream}
    with tempfile.TemporaryDirectory(prefix="obcidian-smoke-") as workdir:
        if nginx := os.environ.get("NGINX_EXECUTABLE"):
            temporary = Path(workdir)
            server = (root / "nginx.conf").read_text().replace(
                "${API_PROXY_TARGET}", upstream
            ).replace("listen 80;", f"listen 127.0.0.1:{port};").replace(
                "/usr/share/nginx/html", '"' + str(root / "dist") + '"'
            )
            config = temporary / "nginx.conf"
            config.write_text(
                "worker_processes 1; error_log stderr; pid nginx.pid; events {}\n"
                "http { access_log off; client_body_temp_path body; proxy_temp_path proxy; "
                "fastcgi_temp_path fastcgi; uwsgi_temp_path uwsgi; scgi_temp_path scgi; "
                "types { text/html html; text/css css; "
                "text/javascript js; application/json json; image/svg+xml svg; }\n"
                + server + "\n}\n"
            )
            command = [nginx, "-p", workdir + "/", "-c", str(config), "-g", "daemon off;"]
        else:
            command = ["node", str(root / "node_modules/vite/bin/vite.js"), "preview",
                       "--host", "127.0.0.1", "--strictPort", "--port", str(port)]
        with subprocess.Popen(command, cwd=root, env=server_env) as web:
            try:
                for _ in range(60):
                    if web.poll() is not None:
                        raise RuntimeError("Frontend server stopped")
                    try:
                        with urlopen(target, timeout=1) as resp:
                            if resp.status == 200:
                                break
                    except OSError:
                        time.sleep(0.1)
                else:
                    raise RuntimeError("Frontend server did not start")
                yield target
            finally:
                web.terminate()
                web.wait(timeout=10)

def run_smoke():
    root = Path(__file__).resolve().parents[1]
    gateway = ThreadingHTTPServer(("127.0.0.1", 0), FixtureGateway)
    threading.Thread(target=gateway.serve_forever, daemon=True).start()
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    try:
        with serve_frontend(root, port, f"http://127.0.0.1:{gateway.server_port}") as target:
            with sync_playwright() as pw:
                options = {"args": ["--disable-dev-shm-usage"]}
                if os.environ.get("CHROME_EXECUTABLE"):
                    options["executable_path"] = os.environ["CHROME_EXECUTABLE"]
                browser = pw.chromium.launch(**options)
                page = browser.new_page(locale="ru-RU", viewport={"width": 1440, "height": 900})
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(target + "/auth")
                page.get_by_role("button", name="Вход", exact=True).click()
                page.locator("#login-username").fill("demo-user")
                page.locator("#login-password").fill("not-a-real-password")
                page.get_by_role("button", name="Войти", exact=True).click()
                page.wait_for_url("**/profile/owner")
                print("login and profile: PASS", flush=True)

                page.goto(target)
                page.get_by_role("button", name="Создать", exact=True).click()
                page.wait_for_url("**/workspace/workspace-1")
                page.get_by_role("button", name="Добавить источник").click()
                page.locator("#source-file-upload").set_input_files({
                    "name": "mvp-fixture.txt", "mimeType": "text/plain", "buffer": b"synthetic text",
                })
                page.get_by_role("button", name="Добавить", exact=True).click()
                page.get_by_text("mvp-fixture.txt", exact=True).last.wait_for()
                page.wait_for_function(
                    "document.getElementById('workspace-request-input')?.disabled === false")
                print("workspace, synthetic upload and indexing poll through /api: PASS", flush=True)

                page.locator("#workspace-request-input").fill("Проверочный вопрос")
                page.get_by_role("button", name="Отправить сообщение").click()
                reply = page.get_by_text("Проверочный ответ от подставного Gateway", exact=True)
                reply.wait_for()
                question = page.get_by_text("Проверочный вопрос", exact=True)
                assert question.bounding_box()["y"] < reply.bounding_box()["y"]
                print("chat request and chronological response rendering: PASS", flush=True)

                page.get_by_role("button", name="Добавить заметку").click()
                editor = page.locator(".tiptap[contenteditable=true]")
                editor.fill("Проверочная заметка")
                page.wait_for_function(
                    """async () => {
                        const res = await fetch('/api/workspace/api/v1/workspaces/workspace-1/note/note-1');
                        return res.ok && JSON.stringify(await res.json()).includes('Проверочная заметка');
                    }"""
                )
                print("note create and autosave: PASS", flush=True)
                if os.environ.get("UI_SMOKE_SCREENSHOT_DIR"):
                    dest = Path(os.environ["UI_SMOKE_SCREENSHOT_DIR"])
                    dest.mkdir(parents=True, exist_ok=True)
                    page.screenshot(path=dest / "workspace-fixture.png")

                page.get_by_role("link", name="Аудиоинтервью").click()
                page.get_by_role("button", name="Сгенерировать").click()
                page.wait_for_function("document.querySelector('audio')?.readyState >= 1")
                page.get_by_role("button", name="Воспроизвести").click()
                page.wait_for_function("document.querySelector('audio')?.currentTime > 0")
                print("audio fixture request and playback: PASS", flush=True)
                if os.environ.get("UI_SMOKE_SCREENSHOT_DIR"):
                    page.screenshot(path=dest / "audio-fixture.png")
                assert FixtureGateway.refresh_calls == 1, FixtureGateway.refresh_calls

                expired = browser.new_page(locale="ru-RU")
                expired.add_init_script("localStorage.setItem('refreshToken', 'invalid-demo-token')")
                expired.goto(target + "/workspace/workspace-1")
                expired.locator("#login-username").wait_for()
                expired.get_by_text("Сеанс завершён. Войдите снова, чтобы продолжить.", exact=True).wait_for()
                print("expired fixture session returns to sign-in: PASS", flush=True)
                assert FixtureGateway.refresh_calls == 2, FixtureGateway.refresh_calls
                assert not errors, errors
                browser.close()
    finally:
        gateway.shutdown()
        gateway.server_close()


if __name__ == "__main__":
    run_smoke()
