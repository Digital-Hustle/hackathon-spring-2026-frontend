import { cn } from "@/shared/lib/utils";
import { Skeleton } from "@/shared/ui/Skeleton/Skeleton";

import { WorkSpaceView } from "../model/consts/workSpace";

interface WorkSpaceListItemSkeletonProps {
  view: WorkSpaceView;
  className?: string;
}

export function WorkSpaceListItemSkeleton({
  view,
  className,
}: WorkSpaceListItemSkeletonProps) {
  return (
    <div
      className={cn(
        "bg-card flex gap-3 rounded-xl border p-4",
        view === WorkSpaceView.ROW ? "items-center" : "min-h-28 items-start",
        className,
      )}
    >
      <Skeleton className="size-8 shrink-0" />
      <div className="flex-1 space-y-2 py-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="size-4 shrink-0" />
    </div>
  );
}
