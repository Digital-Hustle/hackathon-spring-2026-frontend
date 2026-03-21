import {
  AudioLines,
  BrainCircuit,
  FileText,
  Presentation,
  ScrollText,
  WalletCards,
} from "lucide-react";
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
      title: "Аудиоинтервью",
      description: "Аудио-версия вашего исследования в формате интервью",
      href: getRouteAudio(workspaceId),
      icon: AudioLines,
      colorScheme: "orange",
    },
    {
      id: "mind-map",
      title: "Ментальная карта",
      description: "Визуальная карта связей",
      href: getRouteMindMap(workspaceId),
      icon: BrainCircuit,
      colorScheme: "green",
    },
    {
      id: "brief",
      title: "Отчёты",
      description: "Краткая выжимка из источников",
      href: getRouteBrief(workspaceId),
      icon: FileText,
      colorScheme: "blue",
    },
    {
      id: "presentation",
      title: "Презентация",
      description: "Генерация слайдов",
      href: getRoutePresentation(workspaceId),
      icon: Presentation,
      colorScheme: "purple",
      comingSoon: true,
    },
    {
      id: "quiz",
      title: "Тест",
      description: "Проверка знаний по источникам",
      href: getRouteQuiz(workspaceId),
      icon: ScrollText,
      colorScheme: "yellow",
      comingSoon: true,
    },
    {
      id: "cards",
      title: "Карточки",
      description: "Флеш-карточки для запоминания",
      href: getRouteCards(workspaceId),
      icon: WalletCards,
      colorScheme: "cyan",
      comingSoon: true,
    },
  ];
}
