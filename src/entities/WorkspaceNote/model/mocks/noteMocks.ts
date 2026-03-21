import type { WorkspaceNote } from "../types/workspaceNote";

export const MOCK_NOTES: WorkspaceNote[] = [
  {
    id: "note-1",
    workspaceId: "1",
    contentJson: {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            { type: "text", text: "Заметки по аудиту кибербезопасности завода." },
          ],
        },
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "Ключевые риски: устаревшие SCADA-контроллеры, отсутствие сегментации OT/IT.",
            },
          ],
        },
      ],
    },
    updatedAt: "2026-03-20T14:30:00Z",
  },
  {
    id: "note-2",
    workspaceId: "1",
    contentJson: {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [{ type: "text", text: "Резюме встречи с командой безопасности" }],
        },
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "Решено: провести полный аудит сетевой инфраструктуры в Q2.",
            },
          ],
        },
      ],
    },
    updatedAt: "2026-03-19T10:00:00Z",
  },
  {
    id: "note-3",
    workspaceId: "1",
    contentJson: {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [{ type: "text", text: "Черновик отчёта для руководства" }],
        },
      ],
    },
    updatedAt: "2026-03-18T16:45:00Z",
  },
];
