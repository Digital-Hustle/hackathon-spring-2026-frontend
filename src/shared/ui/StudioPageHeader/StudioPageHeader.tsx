import { ChevronLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button } from "@/shared/ui/Button/Button";
import type { LucideIcon } from "lucide-react";

interface StudioPageHeaderProps {
  title: string;
  icon: LucideIcon;
  backHref: string;
}

export function StudioPageHeader({ title, icon: Icon, backHref }: StudioPageHeaderProps) {
  const { t } = useTranslation("common");

  return (
    <div className="border-border/60 bg-background/80 sticky top-0 z-20 flex h-14 items-center gap-3 border-b px-4 backdrop-blur-xl">
      <Link to={backHref}>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t("back")}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </Link>

      <div className="bg-border h-5 w-px" />

      <Icon className="text-primary h-4 w-4" />
      <span className="text-foreground text-sm font-semibold">{title}</span>
    </div>
  );
}
