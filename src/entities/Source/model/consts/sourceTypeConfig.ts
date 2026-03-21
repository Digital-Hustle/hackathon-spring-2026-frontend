import { FileText } from "lucide-react";
import { SourceType } from "../types/source";
import type { LucideIcon } from "lucide-react";

interface SourceTypeConfigItem {
  icon: LucideIcon;
  label: string;
  iconColor: string;
  iconBg: string;
  activeBg: string;
  activeBorder: string;
  accentColor: string;
}

export const SOURCE_TYPE_CONFIG: Record<SourceType, SourceTypeConfigItem> = {
  [SourceType.PDF]: {
    icon: FileText,
    label: "PDF",
    iconColor: "text-red-600 dark:text-red-300",
    iconBg: "bg-red-100 dark:bg-red-500/20",
    activeBg: "bg-red-50 dark:bg-red-950/40",
    activeBorder: "border-red-300 dark:border-red-500/50",
    accentColor: "bg-red-500",
  },
  [SourceType.DOC]: {
    icon: FileText,
    label: "DOC",
    iconColor: "text-blue-600 dark:text-blue-300",
    iconBg: "bg-blue-100 dark:bg-blue-500/20",
    activeBg: "bg-blue-50 dark:bg-blue-950/40",
    activeBorder: "border-blue-300 dark:border-blue-500/50",
    accentColor: "bg-blue-500",
  },
  [SourceType.DOCX]: {
    icon: FileText,
    label: "DOCX",
    iconColor: "text-blue-600 dark:text-blue-300",
    iconBg: "bg-blue-100 dark:bg-blue-500/20",
    activeBg: "bg-blue-50 dark:bg-blue-950/40",
    activeBorder: "border-blue-300 dark:border-blue-500/50",
    accentColor: "bg-blue-500",
  },
  [SourceType.TXT]: {
    icon: FileText,
    label: "TXT",
    iconColor: "text-yellow-600 dark:text-yellow-300",
    iconBg: "bg-yellow-100 dark:bg-yellow-500/20",
    activeBg: "bg-yellow-50 dark:bg-yellow-950/40",
    activeBorder: "border-yellow-300 dark:border-yellow-500/50",
    accentColor: "bg-yellow-500",
  },
};
