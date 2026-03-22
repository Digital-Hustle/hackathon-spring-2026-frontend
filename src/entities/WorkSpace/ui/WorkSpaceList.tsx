import { memo } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/shared/lib/utils";

import { WorkSpaceListItem } from "./WorkSpaceListItem";
import { WorkSpaceListItemSkeleton } from "./WorkSpaceListItemSkeleton";
import { WorkSpaceView } from "../model/consts/workSpace";
import type { Workspace } from "../model/types/workSpace";

interface WorkSpaceListProps {
  workspaces: Workspace[];
  view?: WorkSpaceView;
  isLoading?: boolean;
  className?: string;
  onToggleFavorite?: (id: string) => void;
}

const SKELETON_COUNTS: Record<WorkSpaceView, number> = {
  [WorkSpaceView.BLOCK]: 6,
  [WorkSpaceView.ROW]: 4,
};

const getSkeletons = (view: WorkSpaceView) =>
  new Array(SKELETON_COUNTS[view]).fill(0).map((_, index) => (
    <WorkSpaceListItemSkeleton
      key={index}
      view={view}
    />
  ));

const containerClasses: Record<WorkSpaceView, string> = {
  [WorkSpaceView.BLOCK]:
    "grid grid-cols-1 gap-4 md:grid-cols-3 md:[grid-auto-rows:minmax(180px,auto)] [grid-auto-flow:dense]",
  [WorkSpaceView.ROW]: "flex flex-col gap-3",
};

export const WorkSpaceList = memo(
  ({
    workspaces,
    view = WorkSpaceView.BLOCK,
    isLoading,
    className,
    onToggleFavorite,
  }: WorkSpaceListProps) => {
    const { t } = useTranslation("main");

    if (!isLoading && workspaces.length === 0) {
      return (
        <div
          className={cn(
            "flex flex-col items-center justify-center py-16 text-center",
            className,
          )}
        >
          <span className="text-5xl">📂</span>
          <p className="text-muted-foreground mt-4 text-sm">{t("noWorkspacesYet")}</p>
        </div>
      );
    }

    return (
      <div className={cn(containerClasses[view], className)}>
        {workspaces.map(
          (workspace) =>
            workspace && (
              <WorkSpaceListItem
                key={workspace.id}
                workspace={workspace}
                view={view}
                onToggleFavorite={onToggleFavorite}
              />
            ),
        )}
        {isLoading && getSkeletons(view)}
      </div>
    );
  },
);
