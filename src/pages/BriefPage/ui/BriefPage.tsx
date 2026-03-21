import { FileText } from "lucide-react";
import { memo } from "react";
import { useParams } from "react-router-dom";
import { getRouteWorkspace } from "@/shared/const/router";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { StudioPageHeader } from "@/shared/ui/StudioPageHeader/StudioPageHeader";

const BriefPage = () => {
  const { id = "" } = useParams<{ id: string }>();

  return (
    <>
      <StudioPageHeader
        title="Отчёты"
        icon={FileText}
        backHref={getRouteWorkspace(id)}
      />
      <ContentContainer
        size="xl"
        className="py-10"
      >
        <h1 className="text-foreground text-xl font-bold">Отчёты</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          Краткая выжимка из источников. Скоро здесь появится функционал.
        </p>
      </ContentContainer>
    </>
  );
};

export default memo(BriefPage);
