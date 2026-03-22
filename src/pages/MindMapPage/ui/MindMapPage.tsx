import { BrainCircuit } from "lucide-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { getRouteWorkspace } from "@/shared/const/router";
import { StudioPageHeader } from "@/shared/ui/StudioPageHeader/StudioPageHeader";
import { MindMapCanvas } from "@/widgets/MindMapCanvas";

const MindMapPage = () => {
  const { t } = useTranslation("mindmap");
  const { id: workspaceId = "" } = useParams<{ id: string }>();

  return (
    <div className="flex h-[calc(100dvh-4rem)] flex-col">
      <StudioPageHeader
        title={t("mindMap")}
        icon={BrainCircuit}
        backHref={getRouteWorkspace(workspaceId)}
      />
      <div className="flex-1">
        <MindMapCanvas />
      </div>
    </div>
  );
};

export default memo(MindMapPage);
