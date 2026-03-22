import {
  AudioLines,
  BrainCircuit,
  FileText,
  Presentation,
  ScrollText,
  WalletCards,
} from "lucide-react";
import i18n from "@/shared/config/i18n/i18n";
import {
  getRouteAudio,
  getRouteBrief,
  getRouteCards,
  getRouteMindMap,
  getRoutePresentation,
  getRouteQuiz,
} from "@/shared/const/router";
import type { StudioTool } from "../types/studioTool";

export function getStudioTools(workspaceId: string): StudioTool[] {
  return [
    {
      id: "audio-summary",
      title: i18n.t("audioInterview", { ns: "common" }),
      description: i18n.t("audioInterviewDesc", { ns: "common" }),
      href: getRouteAudio(workspaceId),
      icon: AudioLines,
      colorScheme: "orange",
    },
    {
      id: "mind-map",
      title: i18n.t("mindMap", { ns: "common" }),
      description: i18n.t("mindMapDesc", { ns: "common" }),
      href: getRouteMindMap(workspaceId),
      icon: BrainCircuit,
      colorScheme: "green",
    },
    {
      id: "brief",
      title: i18n.t("reports", { ns: "common" }),
      description: i18n.t("reportsDesc", { ns: "common" }),
      href: getRouteBrief(workspaceId),
      icon: FileText,
      colorScheme: "blue",
    },
    {
      id: "presentation",
      title: i18n.t("presentation", { ns: "common" }),
      description: i18n.t("presentationDesc", { ns: "common" }),
      href: getRoutePresentation(workspaceId),
      icon: Presentation,
      colorScheme: "purple",
      comingSoon: true,
    },
    {
      id: "quiz",
      title: i18n.t("quiz", { ns: "common" }),
      description: i18n.t("quizDesc", { ns: "common" }),
      href: getRouteQuiz(workspaceId),
      icon: ScrollText,
      colorScheme: "yellow",
      comingSoon: true,
    },
    {
      id: "cards",
      title: i18n.t("cards", { ns: "common" }),
      description: i18n.t("cardsDesc", { ns: "common" }),
      href: getRouteCards(workspaceId),
      icon: WalletCards,
      colorScheme: "cyan",
      comingSoon: true,
    },
  ];
}
