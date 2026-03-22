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

const colorSchemeStyles: Record<
  GlassCardColorScheme,
  { card: string; iconWrap: string }
> = {
  orange: {
    card: "from-orange-500/10 to-amber-500/5 border-orange-500/20 hover:border-orange-500/40",
    iconWrap: "bg-orange-500/15 text-orange-400",
  },
  green: {
    card: "from-emerald-500/10 to-green-500/5 border-emerald-500/20 hover:border-emerald-500/40",
    iconWrap: "bg-emerald-500/15 text-emerald-400",
  },
  blue: {
    card: "from-blue-500/10 to-sky-500/5 border-blue-500/20 hover:border-blue-500/40",
    iconWrap: "bg-blue-500/15 text-blue-400",
  },
  purple: {
    card: "from-purple-500/10 to-violet-500/5 border-purple-500/20 hover:border-purple-500/40",
    iconWrap: "bg-purple-500/15 text-purple-400",
  },
  yellow: {
    card: "from-yellow-500/10 to-amber-500/5 border-yellow-500/20 hover:border-yellow-500/40",
    iconWrap: "bg-yellow-500/15 text-yellow-400",
  },
  cyan: {
    card: "from-cyan-500/10 to-teal-500/5 border-cyan-500/20 hover:border-cyan-500/40",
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
        "group relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border bg-gradient-to-br p-3 text-center transition-all",
        comingSoon ? "pointer-events-none opacity-50" : "hover:scale-105 hover:shadow-lg",
        styles.card,
        className,
      )}
      onClick={!href && !comingSoon ? onClick : undefined}
    >
      <div
        className={cn(
          "rounded-xl p-2 backdrop-blur-sm transition-transform group-hover:scale-110",
          styles.iconWrap,
        )}
      >
        {icon}
      </div>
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
