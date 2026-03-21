import { cn } from "@/shared/lib/utils";
import { Skeleton } from "@/shared/ui/Skeleton/Skeleton";

import { WorkSpaceView } from "../model/consts/workSpace";

interface WorkSpaceListItemSkeletonProps {
  view: WorkSpaceView;
  className?: string;
}

function BlockSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bg-card flex min-h-[160px] flex-col justify-between rounded-2xl border p-5",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <Skeleton className="h-10 w-10 rounded-xl" />
        <Skeleton className="h-4 w-4 rounded-full" />
      </div>

      <div className="mt-auto space-y-2.5 pt-4">
        <div className="flex gap-1.5">
          <Skeleton className="h-4 w-12 rounded-full" />
          <Skeleton className="h-4 w-16 rounded-full" />
        </div>
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3.5 w-20" />
      </div>
    </div>
  );
}

function RowSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("bg-card flex items-center gap-4 rounded-2xl border p-4", className)}
    >
      <Skeleton className="h-12 w-12 shrink-0 rounded-xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-3.5 w-24" />
      </div>
      <Skeleton className="h-3.5 w-16 shrink-0" />
    </div>
  );
}

export function WorkSpaceListItemSkeleton({
  view,
  className,
}: WorkSpaceListItemSkeletonProps) {
  if (view === WorkSpaceView.ROW) {
    return <RowSkeleton className={className} />;
  }
  return <BlockSkeleton className={className} />;
}
