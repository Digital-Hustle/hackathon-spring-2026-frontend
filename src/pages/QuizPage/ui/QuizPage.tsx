import { Construction, ScrollText } from "lucide-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { getRouteWorkspace } from "@/shared/const/router";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { StudioPageHeader } from "@/shared/ui/StudioPageHeader/StudioPageHeader";

const QuizPage = () => {
  const { t } = useTranslation("quiz");
  const { id = "" } = useParams<{ id: string }>();

  return (
    <>
      <StudioPageHeader
        title={t("quiz")}
        icon={ScrollText}
        backHref={getRouteWorkspace(id)}
      />
      <ContentContainer
        size="xl"
        className="flex flex-1 flex-col items-center justify-center py-20"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/15">
          <Construction className="h-7 w-7 text-yellow-400" />
        </div>
        <h2 className="text-foreground mt-5 text-lg font-bold">{t("inDevelopment")}</h2>
        <p className="text-muted-foreground mt-2 max-w-sm text-center text-sm">
          {t("quizDescription")}
        </p>
      </ContentContainer>
    </>
  );
};

export default memo(QuizPage);
