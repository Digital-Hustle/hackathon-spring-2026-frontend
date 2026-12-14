import { FileText, Star } from "lucide-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { getRouteWorkspace } from "@/shared/const/router";
import { cn } from "@/shared/lib/utils";
import Badge from "@/shared/ui/Badge/Badge";
import { Button } from "@/shared/ui/Button/Button";

import { WorkSpaceView } from "../model/consts/workSpace";
import type { Workspace } from "../model/types/workSpace";

interface WorkSpaceListItemProps {
  workspace: Workspace;
  view: WorkSpaceView;
  className?: string;
  onToggleFavorite?: (id: string) => void;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
  });
}

export const WorkSpaceListItem = memo(
  ({ workspace, view, className, onToggleFavorite }: WorkSpaceListItemProps) => {
    const { t } = useTranslation("main");
    const isRow = view === WorkSpaceView.ROW;
    const favoriteLabel = t(workspace.isFavourite ? "removeFavorite" : "addFavorite");

    return (
      <article
        className={cn(
          "bg-card hover:border-muted-foreground/50 relative flex gap-3 rounded-xl border p-4 transition-colors",
          isRow ? "items-center" : "min-h-28 items-start",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-md text-base"
        >
          {workspace.icon || <FileText className="size-4" />}
        </span>
        <div className="min-w-0 flex-1">
          <h2
            className={cn(
              "text-card-foreground text-sm font-semibold",
              isRow && "truncate",
            )}
          >
            <Link
              to={getRouteWorkspace(workspace.id)}
              className="focus-visible:outline-ring after:absolute after:inset-0 after:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {workspace.title ?? t("untitledWorkspace")}
            </Link>
          </h2>
          <div className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <time dateTime={workspace.createdAt}>{formatDate(workspace.createdAt)}</time>
            {workspace.tag ? <Badge>{workspace.tag}</Badge> : null}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          className="relative z-10"
          onClick={() => onToggleFavorite?.(workspace.id)}
          aria-label={favoriteLabel}
          aria-pressed={workspace.isFavourite}
          title={favoriteLabel}
        >
          <Star
            className={cn(
              "size-4",
              workspace.isFavourite
                ? "fill-primary text-primary"
                : "text-muted-foreground",
            )}
          />
        </Button>
      </article>
    );
  },
);
