import { Construction, WalletCards } from "lucide-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { getRouteWorkspace } from "@/shared/const/router";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { StudioPageHeader } from "@/shared/ui/StudioPageHeader/StudioPageHeader";

const CardsPage = () => {
  const { t } = useTranslation("cards");
  const { id = "" } = useParams<{ id: string }>();

  return (
    <>
      <StudioPageHeader
        title={t("cards")}
        icon={WalletCards}
        backHref={getRouteWorkspace(id)}
      />
      <ContentContainer
        size="xl"
        className="flex flex-1 flex-col items-center justify-center py-20"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15">
          <Construction className="h-7 w-7 text-cyan-400" />
        </div>
        <h2 className="text-foreground mt-5 text-lg font-bold">{t("inDevelopment")}</h2>
        <p className="text-muted-foreground mt-2 max-w-sm text-center text-sm">
          {t("cardsDescription")}
        </p>
      </ContentContainer>
    </>
  );
};

export default memo(CardsPage);
