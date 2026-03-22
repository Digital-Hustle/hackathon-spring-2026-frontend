import { memo, useCallback, useState } from "react";
import { useParams } from "react-router-dom";
import { useSourcesQuery } from "@/entities/Source";
import { useWorkspaceQuery } from "@/entities/WorkSpace";
import { useUpdateWorkspaceMutation } from "@/features/edit-workspace";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/shared/ui/resizable";
import { SourcesPanel } from "@/widgets/SourcesPanel";
import { StudioPanel } from "@/widgets/StudioPanel";
import { WorkspaceHistoryPanel } from "@/widgets/WorkspaceHistoryPanel";

const WorkspacePage = () => {
  const { id = "" } = useParams<{ id: string }>();
  const { data: workspace } = useWorkspaceQuery(id);
  const { data: sources = [] } = useSourcesQuery(id);
  const updateWorkspace = useUpdateWorkspaceMutation(id);

  const title = workspace?.title ?? "";
  const icon = workspace?.icon ?? null;
  const hasDocuments = sources.length > 0;

  const [isSourcesPanelOpen, setIsSourcesPanelOpen] = useState(true);
  const [isStudioPanelOpen, setIsStudioPanelOpen] = useState(hasDocuments);
  const [prevHasDocuments, setPrevHasDocuments] = useState(hasDocuments);

  if (hasDocuments && !prevHasDocuments) {
    setPrevHasDocuments(true);
    setIsStudioPanelOpen(true);
  }

  const handleTitleChange = useCallback(
    (newTitle: string) => {
      updateWorkspace.mutate({ title: newTitle });
    },
    [updateWorkspace],
  );

  const handleToggleSourcesPanel = useCallback(() => {
    setIsSourcesPanelOpen((prev) => !prev);
  }, []);

  const handleToggleStudioPanel = useCallback(() => {
    setIsStudioPanelOpen((prev) => !prev);
  }, []);

  return (
    <div className="h-[calc(100dvh-4rem)]">
      <ResizablePanelGroup
        orientation="horizontal"
        className="h-full w-full"
      >
        {isSourcesPanelOpen && (
          <>
            <ResizablePanel
              id="sources"
              defaultSize="18%"
              minSize="220px"
              maxSize="420px"
            >
              <div className="h-full min-w-0 overflow-hidden">
                <SourcesPanel
                  workspaceId={id}
                  onToggleCollapse={handleToggleSourcesPanel}
                />
              </div>
            </ResizablePanel>

            <ResizableHandle withHandle />
          </>
        )}

        <ResizablePanel
          id="history"
          defaultSize={
            isSourcesPanelOpen && isStudioPanelOpen
              ? "57%"
              : isSourcesPanelOpen || isStudioPanelOpen
                ? "75%"
                : "100%"
          }
          minSize="480px"
        >
          <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden">
            <WorkspaceHistoryPanel
              workspaceId={id}
              icon={icon}
              title={title}
              canToggleStudio={hasDocuments}
              onTitleChange={handleTitleChange}
              onToggleSourcesPanel={handleToggleSourcesPanel}
              onToggleStudioPanel={handleToggleStudioPanel}
            />
          </div>
        </ResizablePanel>

        {isStudioPanelOpen && hasDocuments && (
          <>
            <ResizableHandle withHandle />

            <ResizablePanel
              id="studio"
              defaultSize="25%"
              minSize="280px"
              maxSize="520px"
            >
              <div className="h-full min-w-0 overflow-hidden">
                <StudioPanel
                  workspaceId={id}
                  onToggleCollapse={handleToggleStudioPanel}
                />
              </div>
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>
    </div>
  );
};

export default memo(WorkspacePage);
