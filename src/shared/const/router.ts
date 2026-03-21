export const AppRoutes = {
  AUTH: "auth",
  MAIN: "main",
  PROFILE: "profile",
  WORKSPACE: "workspace",
  MIND_MAP: "mind_map",
  AUDIO_SUMMARY: "audio_summary",
  BRIEF: "brief",
  PRESENTATION: "presentation",
  QUIZ: "quiz",
  CARDS: "cards",
  FORBIDDEN: "forbidden",
  //last
  NOT_FOUND: "not_found",
} as const;

export type AppRoutes = (typeof AppRoutes)[keyof typeof AppRoutes];

export const getRouteMain = () => "/";
export const getRouteAuth = () => "/auth";
export const getRouteWorkspace = (id: string) => `/workspace/${id}`;
export const getRouteMindMap = (workspaceId: string) =>
  `/workspace/${workspaceId}/mindmap`;
export const getRouteAudio = (workspaceId: string) => `/workspace/${workspaceId}/audio`;
export const getRouteBrief = (workspaceId: string) => `/workspace/${workspaceId}/brief`;
export const getRoutePresentation = (workspaceId: string) =>
  `/workspace/${workspaceId}/presentation`;
export const getRouteQuiz = (workspaceId: string) => `/workspace/${workspaceId}/quiz`;
export const getRouteCards = (workspaceId: string) => `/workspace/${workspaceId}/cards`;
export const getRouteProfile = (id: string) => `/profile/${id}`;
export const getRouteForbidden = () => "/forbidden";

export const AppRouteByPathPattern: Record<string, AppRoutes> = {
  [getRouteMain()]: AppRoutes.MAIN,
  [getRouteAuth()]: AppRoutes.AUTH,
  [getRouteWorkspace(":id")]: AppRoutes.WORKSPACE,
  [getRouteMindMap(":id")]: AppRoutes.MIND_MAP,
  [getRouteAudio(":id")]: AppRoutes.AUDIO_SUMMARY,
  [getRouteBrief(":id")]: AppRoutes.BRIEF,
  [getRoutePresentation(":id")]: AppRoutes.PRESENTATION,
  [getRouteQuiz(":id")]: AppRoutes.QUIZ,
  [getRouteCards(":id")]: AppRoutes.CARDS,
  [getRouteProfile(":id")]: AppRoutes.PROFILE,
  [getRouteForbidden()]: AppRoutes.FORBIDDEN,
};
