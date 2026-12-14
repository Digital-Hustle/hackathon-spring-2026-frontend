import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { cn } from "@/shared/lib/utils";
import type { ReactNode } from "react";

export type GlassCardColorScheme =
  | "orange"
  | "green"
  | "blue"
  | "purple"
  | "yellow"
  | "cyan";

const colorSchemeStyles: Record<GlassCardColorScheme, { iconWrap: string }> = {
  orange: {
    iconWrap: "bg-orange-500/15 text-orange-400",
  },
  green: {
    iconWrap: "bg-emerald-500/15 text-emerald-400",
  },
  blue: {
    iconWrap: "bg-blue-500/15 text-blue-400",
  },
  purple: {
    iconWrap: "bg-purple-500/15 text-purple-400",
  },
  yellow: {
    iconWrap: "bg-yellow-500/15 text-yellow-400",
  },
  cyan: {
    iconWrap: "bg-cyan-500/15 text-cyan-400",
  },
};

interface GlassCardProps {
  icon: ReactNode;
  label: string;
  colorScheme: GlassCardColorScheme;
  href?: string;
  onClick?: () => void;
  comingSoon?: boolean;
  className?: string;
}

export function GlassCard({
  icon,
  label,
  colorScheme,
  href,
  onClick,
  comingSoon,
  className,
}: GlassCardProps) {
  const { t } = useTranslation("common");
  const styles = colorSchemeStyles[colorScheme];

  const content = (
    <div
      className={cn(
        "group bg-card relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border p-3 text-center transition-all",
        comingSoon ? "pointer-events-none opacity-50" : "hover:bg-muted",
        className,
      )}
      onClick={!href && !comingSoon ? onClick : undefined}
    >
      <div className={cn("rounded-xl p-2", styles.iconWrap)}>{icon}</div>
      <span className="text-muted-foreground group-hover:text-foreground text-[10px] leading-tight font-semibold">
        {label}
      </span>
      {comingSoon && (
        <span className="bg-muted/80 text-muted-foreground absolute right-1.5 bottom-1.5 rounded-md px-1.5 py-0.5 text-[8px] font-semibold">
          {t("comingSoon")}
        </span>
      )}
    </div>
  );

  if (comingSoon) return content;
  if (href) return <Link to={href}>{content}</Link>;
  return content;
}
