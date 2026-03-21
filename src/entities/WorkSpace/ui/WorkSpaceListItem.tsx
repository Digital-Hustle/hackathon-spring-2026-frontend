import { Clock, Star } from "lucide-react";
import { memo } from "react";
import { Link } from "react-router-dom";

import { getRouteWorkspace } from "@/shared/const/router";
import { cn } from "@/shared/lib/utils";
import Badge from "@/shared/ui/Badge/Badge";
import { Button } from "@/shared/ui/Button/Button";

import { gridSpanBySize } from "../lib/getGridSpan";
import { WorkSpaceSize, WorkSpaceView } from "../model/consts/workSpace";
import type { Workspace } from "../model/types/workSpace";

interface WorkSpaceListItemProps {
  workspace: Workspace;
  view: WorkSpaceView;
  className?: string;
  onToggleFavorite?: (id: string) => void;
}

const sizeConfig = {
  [WorkSpaceSize.BIG]: {
    emoji: "text-5xl",
    title: "text-2xl md:text-3xl",
    padding: "p-6 md:p-8",
    featured: true,
  },
  [WorkSpaceSize.MEDIUM]: {
    emoji: "text-3xl",
    title: "text-xl",
    padding: "p-5 md:p-6",
    featured: false,
  },
  [WorkSpaceSize.SMALL]: {
    emoji: "text-3xl",
    title: "text-base",
    padding: "p-5",
    featured: false,
  },
} as const;

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
  });
}

function FavoriteButton({
  isFavorite,
  onClick,
  size = "icon-sm",
}: {
  isFavorite: boolean;
  onClick?: () => void;
  size?: "icon-xs" | "icon-sm";
}) {
  return (
    <Button
      variant="ghost"
      size={size}
      className="relative z-20 shrink-0 rounded-full"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.();
      }}
    >
      <Star
        className={cn(
          "size-5",
          isFavorite ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground",
        )}
      />
    </Button>
  );
}

function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;

  return (
    <div className="mb-2.5 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <Badge
          key={tag}
          className="text-foreground/70 dark:text-foreground/70 px-2.5 py-0.5 text-xs"
        >
          {tag}
        </Badge>
      ))}
    </div>
  );
}

function BlockCard({
  workspace,
  className,
  onToggleFavorite,
}: Omit<WorkSpaceListItemProps, "view">) {
  const config = sizeConfig[workspace.sizeType];

  return (
    <Link
      to={getRouteWorkspace(workspace.id)}
      className={cn(
        "group bg-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300",
        "hover:border-primary/40 hover:shadow-[0_0_25px_rgba(34,197,94,0.15)]",
        config.featured && "border-primary/25",
        config.padding,
        gridSpanBySize[workspace.sizeType],
        className,
      )}
    >
      <div
        className={cn(
          "bg-brand-gradient pointer-events-none absolute inset-0 transition-opacity duration-300",
          config.featured
            ? "opacity-[0.08] group-hover:opacity-[0.15]"
            : "opacity-0 group-hover:opacity-[0.07]",
        )}
      />

      <div className="relative flex items-start justify-between">
        <span
          className={cn(
            "transition-transform duration-300 group-hover:scale-110",
            config.emoji,
          )}
        >
          {workspace.emoji}
        </span>
        <FavoriteButton
          isFavorite={workspace.favorite}
          onClick={() => onToggleFavorite?.(workspace.id)}
        />
      </div>

      <div className="relative mt-auto pt-4">
        <TagList tags={workspace.tags} />

        <h3
          className={cn(
            "text-card-foreground leading-tight font-bold tracking-tight",
            config.title,
          )}
        >
          {workspace.title}
        </h3>

        <div className="text-muted-foreground mt-2 flex items-center gap-1.5 text-xs">
          <Clock className="h-3 w-3" />
          <span>{formatDate(workspace.updatedAt)}</span>
        </div>
      </div>
    </Link>
  );
}

function RowCard({
  workspace,
  className,
  onToggleFavorite,
}: Omit<WorkSpaceListItemProps, "view">) {
  return (
    <Link
      to={getRouteWorkspace(workspace.id)}
      className={cn(
        "group bg-card relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 transition-all duration-300",
        "hover:border-primary/40 hover:shadow-[0_0_25px_rgba(34,197,94,0.15)]",
        className,
      )}
    >
      <div className="bg-brand-gradient pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-[0.05]" />

      <div className="bg-muted relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-2xl">
        {workspace.emoji}
      </div>

      <div className="relative min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-card-foreground truncate font-semibold">
            {workspace.title}
          </span>
        </div>
        {workspace.tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {workspace.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                className="text-foreground/70 dark:text-foreground/70 px-2 py-0 text-[11px]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <span className="text-muted-foreground relative flex shrink-0 items-center gap-1.5 text-xs">
        <Clock className="h-3 w-3" />
        {formatDate(workspace.updatedAt)}
      </span>

      <FavoriteButton
        isFavorite={workspace.favorite}
        size="icon-xs"
        onClick={() => onToggleFavorite?.(workspace.id)}
      />
    </Link>
  );
}

export const WorkSpaceListItem = memo(
  ({ workspace, view, className, onToggleFavorite }: WorkSpaceListItemProps) => {
    if (view === WorkSpaceView.ROW) {
      return (
        <RowCard
          workspace={workspace}
          className={className}
          onToggleFavorite={onToggleFavorite}
        />
      );
    }
    return (
      <BlockCard
        workspace={workspace}
        className={className}
        onToggleFavorite={onToggleFavorite}
      />
    );
  },
);
