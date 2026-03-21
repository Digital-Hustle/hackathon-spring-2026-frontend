import { AudioPage } from "@/pages/AudioPage";
import { AuthPage } from "@/pages/AuthPage";
import { BriefPage } from "@/pages/BriefPage";
import { CardsPage } from "@/pages/CardsPage";
import { ForbiddenPage } from "@/pages/ForbiddenPage";
import { MainPage } from "@/pages/MainPage";
import { MindMapPage } from "@/pages/MindMapPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PresentationPage } from "@/pages/PresentationPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { QuizPage } from "@/pages/QuizPage";
import { WorkspacePage } from "@/pages/WorkspacePage";

import {
  AppRoutes,
  getRouteAudio,
  getRouteAuth,
  getRouteBrief,
  getRouteCards,
  getRouteForbidden,
  getRouteMain,
  getRouteMindMap,
  getRoutePresentation,
  getRouteProfile,
  getRouteQuiz,
  getRouteWorkspace,
} from "@/shared/const/router";
import type { AppRoutesProps } from "@/shared/types/router.ts";

export const routeConfig: Record<AppRoutes, AppRoutesProps> = {
  [AppRoutes.MAIN]: {
    path: getRouteMain(),
    element: <MainPage />,
    authOnly: true,
  },
  [AppRoutes.AUTH]: {
    path: getRouteAuth(),
    element: <AuthPage />,
    guestOnly: true,
  },
  [AppRoutes.WORKSPACE]: {
    path: getRouteWorkspace(":id"),
    element: <WorkspacePage />,
    authOnly: true,
  },
  [AppRoutes.MIND_MAP]: {
    path: getRouteMindMap(":id"),
    element: <MindMapPage />,
    authOnly: true,
  },
  [AppRoutes.AUDIO_SUMMARY]: {
    path: getRouteAudio(":id"),
    element: <AudioPage />,
    authOnly: true,
  },
  [AppRoutes.BRIEF]: {
    path: getRouteBrief(":id"),
    element: <BriefPage />,
    authOnly: true,
  },
  [AppRoutes.PRESENTATION]: {
    path: getRoutePresentation(":id"),
    element: <PresentationPage />,
    authOnly: true,
  },
  [AppRoutes.QUIZ]: {
    path: getRouteQuiz(":id"),
    element: <QuizPage />,
    authOnly: true,
  },
  [AppRoutes.CARDS]: {
    path: getRouteCards(":id"),
    element: <CardsPage />,
    authOnly: true,
  },
  [AppRoutes.PROFILE]: {
    path: getRouteProfile(":id"),
    element: <ProfilePage />,
    authOnly: true,
  },
  [AppRoutes.FORBIDDEN]: {
    path: getRouteForbidden(),
    element: <ForbiddenPage />,
  },
  // last
  [AppRoutes.NOT_FOUND]: {
    path: "*",
    element: <NotFoundPage />,
  },
};
