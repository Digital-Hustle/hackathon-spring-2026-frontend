import { memo, useCallback } from "react";
import { useParams } from "react-router-dom";
import { useWorkspaceQuery, useUpdateWorkspaceMutation } from "@/entities/WorkSpace";
import { Spinner } from "@/shared/ui/Spinner/Spinner";
import { SourcesPanel } from "@/widgets/SourcesPanel";
import { StudioPanel } from "@/widgets/StudioPanel";
import { WorkspaceHistoryPanel } from "@/widgets/WorkspaceHistoryPanel";

const WorkspacePage = () => {
  const { id = "" } = useParams<{ id: string }>();
  const { data: workspace } = useWorkspaceQuery(id);
  const updateWorkspace = useUpdateWorkspaceMutation(id);

  const handleTitleChange = useCallback(
    (newTitle: string) => {
      updateWorkspace.mutate({ title: newTitle });
    },
    [updateWorkspace],
  );

  if (!workspace) {
    return (
      <div className="flex h-[calc(100dvh-4rem)] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100dvh-4rem)]">
      <SourcesPanel
        workspaceId={id}
        updatedAt={workspace.updatedAt}
      />
      <WorkspaceHistoryPanel
        workspaceId={id}
        emoji={workspace.emoji}
        title={workspace.title}
        updatedAt={workspace.updatedAt}
        onTitleChange={handleTitleChange}
      />
      <StudioPanel workspaceId={id} />
    </div>
  );
};

export default memo(WorkspacePage);
