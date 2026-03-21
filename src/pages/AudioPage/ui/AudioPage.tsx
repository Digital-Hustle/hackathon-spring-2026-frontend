import { AudioLines, RefreshCw, Sparkles } from "lucide-react";
import { memo, useCallback } from "react";
import { useParams } from "react-router-dom";
import { useSourcesQuery } from "@/entities/Source";
import {
  useWorkspaceAudioQuery,
  useCreateAudioMutation,
  useRegenerateAudioMutation,
} from "@/entities/WorkspaceAudio";
import { getRouteWorkspace } from "@/shared/const/router";
import { Button } from "@/shared/ui/Button/Button";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { Spinner } from "@/shared/ui/Spinner/Spinner";
import { StudioPageHeader } from "@/shared/ui/StudioPageHeader/StudioPageHeader";
import { AudioPlayer } from "./AudioPlayer";

const AudioPage = () => {
  const { id = "" } = useParams<{ id: string }>();

  const { data: audio, isLoading: isAudioLoading } = useWorkspaceAudioQuery(id);
  const { data: sources = [] } = useSourcesQuery(id);

  const createAudio = useCreateAudioMutation(id);
  const regenerateAudio = useRegenerateAudioMutation(id);

  const selectedSourceIds = sources.filter((s) => s.includedInContext).map((s) => s.id);

  const hasAudio = !!audio?.audioUrl;
  const isGenerating = createAudio.isPending || regenerateAudio.isPending;

  const handleGenerate = useCallback(() => {
    createAudio.mutate(selectedSourceIds);
  }, [createAudio, selectedSourceIds]);

  const handleRegenerate = useCallback(() => {
    regenerateAudio.mutate(selectedSourceIds);
  }, [regenerateAudio, selectedSourceIds]);

  return (
    <>
      <StudioPageHeader
        title="Аудиоинтервью"
        icon={AudioLines}
        backHref={getRouteWorkspace(id)}
      />

      <ContentContainer
        size="md"
        className="flex flex-1 flex-col items-center py-12"
      >
        {isAudioLoading ? (
          <Spinner />
        ) : hasAudio ? (
          <>
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-500/15">
              <AudioLines className="h-8 w-8 text-orange-400" />
            </div>

            <h2 className="text-foreground mt-5 text-lg font-bold">Аудиоинтервью</h2>

            <div className="mt-8 w-full max-w-lg">
              <AudioPlayer
                audioUrl={audio.audioUrl}
                durationSeconds={audio.durationSeconds}
              />
            </div>

            <Button
              size="lg"
              variant="outline"
              className="mt-6"
              onClick={handleRegenerate}
              loading={isGenerating}
              disabled={selectedSourceIds.length === 0}
              leftIcon={<RefreshCw className="h-4 w-4" />}
            >
              Сгенерировать на основе новых файлов
            </Button>

            {selectedSourceIds.length === 0 && (
              <p className="text-muted-foreground/60 mt-2 text-xs">
                Выберите источники в рабочем пространстве
              </p>
            )}
          </>
        ) : (
          <>
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-500/15">
              <Sparkles className="h-8 w-8 text-orange-400" />
            </div>

            <h2 className="text-foreground mt-5 text-lg font-bold">
              Создать аудиоинтервью
            </h2>
            <p className="text-muted-foreground mt-2 max-w-sm text-center text-sm">
              На основе выбранных источников будет сгенерирована аудио-версия вашего
              исследования в формате интервью.
            </p>

            <Button
              className="mt-6"
              onClick={handleGenerate}
              loading={isGenerating}
              disabled={selectedSourceIds.length === 0}
              leftIcon={<AudioLines className="h-4 w-4" />}
            >
              Сгенерировать
            </Button>

            {selectedSourceIds.length === 0 && (
              <p className="text-muted-foreground/60 mt-2 text-xs">
                Выберите источники в рабочем пространстве
              </p>
            )}
          </>
        )}
      </ContentContainer>
    </>
  );
};

export default memo(AudioPage);
