import { AudioLines, Sparkles } from "lucide-react";
import { memo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useWorkspaceAudioQuery } from "@/entities/WorkspaceAudio";
import { useCreateAudioMutation } from "@/features/generate-audio";
import { getRouteWorkspace } from "@/shared/const/router";
import { Button } from "@/shared/ui/Button/Button";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { Spinner } from "@/shared/ui/Spinner/Spinner";
import { StudioPageHeader } from "@/shared/ui/StudioPageHeader/StudioPageHeader";
import { AudioPlayer } from "./AudioPlayer";

const AudioPage = () => {
  const { t } = useTranslation("audio");
  const { id = "" } = useParams<{ id: string }>();

  const { data: audio, isLoading } = useWorkspaceAudioQuery(id);
  const createAudio = useCreateAudioMutation(id);

  const hasAudio = !!audio?.audioUrl;

  const handleGenerate = useCallback(() => {
    createAudio.mutate();
  }, [createAudio]);

  return (
    <>
      <StudioPageHeader
        title={t("audioInterview")}
        icon={AudioLines}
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
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-500/15">
              {hasAudio ? (
                <AudioLines className="h-8 w-8 text-orange-400" />
              ) : (
                <Sparkles className="h-8 w-8 text-orange-400" />
              )}
            </div>

            <h2 className="text-foreground mt-5 text-lg font-bold">
              {hasAudio ? t("audioInterview") : t("createAudioInterview")}
            </h2>
            <p className="text-muted-foreground mt-2 max-w-sm text-center text-sm">
              {t("createAudioDescription")}
            </p>

            <Button
              className="mt-6"
              onClick={handleGenerate}
              loading={createAudio.isPending}
              leftIcon={<AudioLines className="h-4 w-4" />}
            >
              {t("generate")}
            </Button>

            {hasAudio && audio ? (
              <div className="mt-8 w-full max-w-lg">
                <AudioPlayer
                  audioUrl={audio.audioUrl}
                  durationSeconds={audio.durationSeconds}
                />
              </div>
            ) : null}
          </>
        )}
      </ContentContainer>
    </>
  );
};

export default memo(AudioPage);
