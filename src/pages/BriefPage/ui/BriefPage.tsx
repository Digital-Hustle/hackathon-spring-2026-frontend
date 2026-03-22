import { FileText, Sparkles } from "lucide-react";
import { memo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useWorkspaceBriefQuery } from "@/entities/WorkspaceBrief";
import { useCreateBriefMutation } from "@/features/generate-brief";
import { getRouteWorkspace } from "@/shared/const/router";
import { Button } from "@/shared/ui/Button/Button";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { Spinner } from "@/shared/ui/Spinner/Spinner";
import { StudioPageHeader } from "@/shared/ui/StudioPageHeader/StudioPageHeader";

const BriefPage = () => {
  const { t } = useTranslation("brief");
  const { id = "" } = useParams<{ id: string }>();

  const { data: brief, isLoading } = useWorkspaceBriefQuery(id);
  const createBrief = useCreateBriefMutation(id);

  const hasBrief = !!brief?.text?.trim();

  const handleGenerate = useCallback(() => {
    createBrief.mutate();
  }, [createBrief]);

  return (
    <>
      <StudioPageHeader
        title={t("reports")}
        icon={FileText}
        backHref={getRouteWorkspace(id)}
      />

      <ContentContainer
        size="md"
        className="flex flex-1 flex-col items-center py-12"
      >
        {isLoading ? (
          <Spinner />
        ) : (
          <>
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-500/15">
              {hasBrief ? (
                <FileText className="h-8 w-8 text-blue-400" />
              ) : (
                <Sparkles className="h-8 w-8 text-blue-400" />
              )}
            </div>

            <h2 className="text-foreground mt-5 text-lg font-bold">
              {hasBrief ? t("reports") : t("createReport")}
            </h2>
            <p className="text-muted-foreground mt-2 max-w-sm text-center text-sm">
              {t("createReportDescription")}
            </p>

            <Button
              className="mt-6"
              onClick={handleGenerate}
              loading={createBrief.isPending}
              leftIcon={<FileText className="h-4 w-4" />}
            >
              {t("generate")}
            </Button>

            {hasBrief && brief ? (
              <div className="border-border/60 bg-card/40 mt-8 w-full max-w-3xl rounded-3xl border p-6 shadow-sm backdrop-blur-sm">
                <p className="text-foreground/95 text-base leading-relaxed whitespace-pre-wrap">
                  {brief.text}
                </p>
              </div>
            ) : null}
          </>
        )}
      </ContentContainer>
    </>
  );
};

export default memo(BriefPage);
