// Isolated UI regressions: render the real components against in-memory fixtures.
// Run from this repository: node --test tests/session-profile-ui.test.cjs
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const ts = require("typescript");
const root = path.join(__dirname, "..");

function loadSource(file, mocks) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(root, file), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
  });
  const result = {};
  const load = (id) => {
    if (Object.hasOwn(mocks, id)) return mocks[id];
    if (["react", "react/jsx-runtime"].includes(id)) return require(id);
    throw new Error("Missing isolated UI fixture: " + id);
  };
  new Function("exports", "require", outputText)(result, load);
  return result;
}
const i18n = (lang, ns) => ({
  useTranslation: () => ({ t: (key) => require(path.join(root, "public/locales", lang, ns + ".json"))[key] }),
});
const render = (component, props) => renderToStaticMarkup(React.createElement(component, props));

for (const lang of ["en", "ru"]) {
  const auth = require(path.join(root, "public/locales", lang, "auth.json"));
  const { AuthWidget } = loadSource("src/widgets/AuthWidget/ui/AuthWidget.tsx", {
    "react-i18next": i18n(lang, "auth"),
    "@/features/AuthByUsername": { LoginForm: () => "LOGIN_FORM" },
    "@/features/RegisterUserByUsername": { RegisterForm: () => "REGISTER_FORM" },
    "@/shared/ui/Tabs/Tabs": { Tabs: () => null },
  });
  test(lang + ": an ended session shows a notice and the login form", () => {
    const html = render(AuthWidget, { sessionEnded: true });
    assert.ok(html.includes('role="status"')); assert.ok(html.includes(auth.sessionEnded));
    assert.ok(html.includes("LOGIN_FORM")); assert.ok(!html.includes("REGISTER_FORM"));
  });
  test(lang + ": a new guest gets the original registration view, without a notice", () => {
    const html = render(AuthWidget, { sessionEnded: false });
    assert.ok(html.includes("REGISTER_FORM")); assert.ok(!html.includes(auth.sessionEnded));
  });
}
for (const isOwner of [true, false]) {
  const profile = require(path.join(root, "public/locales/ru/profile.json"));
  const { default: ProfilePage } = loadSource("src/pages/ProfilePage/ui/ProfilePage.tsx", {
    "react-i18next": i18n("ru", "profile"),
    "react-router-dom": { useParams: () => ({ id: isOwner ? "owner" : "reader" }) },
    "@/entities/User": { useUserStore: (select) => select({ authData: { id: "owner" } }) },
    "@/entities/Profile": { useProfileQuery: () => ({ isLoading: false, error: "missing" }), isProfileNotFoundError: (e) => e === "missing" },
    "@/features/EditableProfileCard": { useEditableProfile: () => ({}) },
    "@/features/ProfilePhotoUpload": { useProfilePhoto: () => ({}) },
    "@/shared/ui/ContentContainer/ContentContainer": { ContentContainer: ({ children }) => children },
    "./CreateProfileView": { CreateProfileView: () => "CREATE_FORM" },
  });
  test(isOwner ? "owner sees profile creation" : "viewer sees missing-profile text and no form", () => {
    const html = render(ProfilePage);
    assert.equal(html.includes("CREATE_FORM"), isOwner);
    assert.equal(html.includes(profile.profileNotFound), !isOwner);
  });
}
test("automatic and explicit logout keep teardown, with distinct sign-in feedback", async () => {
  let clearCount = 0, token = "fixture", callback, flag, initialized;
  const store = { getState: () => ({
    clearAuthData: (value) => { flag = value; }, setAuthData: () => {},
    setIsAuthInitialized: (value) => { initialized = value; },
  }) };
  const shared = { getRefresh: () => token, clear: () => { token = null; } };
  const { performLogout } = loadSource("src/entities/User/lib/performLogout.ts", {
    "@/shared/api/queryClient": { queryClient: { clear: () => { clearCount++; } } },
    "@/shared/lib/tokenStorage/tokenStorage": { tokenStorage: shared }, "../store/userStore": { useUserStore: store },
  });
  const { initAuthData } = loadSource("src/entities/User/lib/initAuthData.ts", {
    "@/shared/api/api": { onSessionExpired: (cb) => { callback = cb; } },
    "@/shared/api/sessionApi": { refreshSession: async () => { throw Error("not renewable"); } },
    "@/shared/lib/tokenStorage/tokenStorage": { tokenStorage: shared }, "./performLogout": { performLogout },
    "../store/userStore": { useUserStore: store },
  });
  await initAuthData();
  assert.equal(flag, true); assert.equal(token, null); assert.equal(initialized, true);
  performLogout(); assert.equal(flag, false);
  callback(); assert.equal(flag, true); assert.equal(clearCount, 3);
});
test("concurrent mounts use a single bootstrap refresh", async () => {
  let refreshes = 0, finishRefresh, initialized = false;
  const { initAuthData } = loadSource("src/entities/User/lib/initAuthData.ts", {
    "@/shared/api/api": { onSessionExpired: () => {} },
    "@/shared/api/sessionApi": {
      refreshSession: () => {
        refreshes++;
        return new Promise((resolve) => { finishRefresh = resolve; });
      },
    },
    "@/shared/lib/tokenStorage/tokenStorage": { tokenStorage: { getRefresh: () => "fixture" } },
    "./performLogout": { performLogout: () => {} },
    "../store/userStore": { useUserStore: { getState: () => ({
      isAuthInitialized: initialized, setAuthData: () => {},
      setIsAuthInitialized: (next) => { initialized = next; },
    }) } },
  });
  const a = initAuthData(), b = initAuthData();
  assert.equal(a, b); assert.equal(refreshes, 1);
  finishRefresh({ id: "owner", username: "test" });
  await Promise.all([a, b]); await initAuthData(); assert.equal(refreshes, 1);
});
test("history render keys do not depend on secure-context browser APIs", () => {
  const { mapMessageDto } = loadSource("src/entities/WorkspaceMessage/lib/mapMessageDto.ts", {
    "../model/types/workspaceMessage": {
      MessageRole: { USER: "user", ASSISTANT: "assistant" }, MessageStatus: { SENT: "sent" },
    },
  });
  // Unavailable in browsers on non-localhost HTTP. Throw if code tries to access it.
  const original = Object.getOwnPropertyDescriptor(globalThis, "crypto");
  Object.defineProperty(globalThis, "crypto", { configurable: true, get() { throw new Error("not available"); } });
  try {
    const a = mapMessageDto({ ownedByUser: true, content: "same" });
    const b = mapMessageDto({ ownedByUser: true, content: "same" });
    assert.notEqual(a.id, b.id); assert.equal(a.content, "same");
  } finally {
    if (original) Object.defineProperty(globalThis, "crypto", original);
    else delete globalThis.crypto;
  }
});
