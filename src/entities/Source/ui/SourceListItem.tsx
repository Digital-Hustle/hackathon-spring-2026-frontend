import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/shared/lib/utils";
import { Switch } from "@/shared/ui/Switch/Switch";
import { SOURCE_TYPE_CONFIG } from "../model/consts/sourceTypeConfig";
import { SourceStatus } from "../model/types/source";
import type { Source } from "../model/types/source";

interface SourceListItemProps {
  source: Source;
  onToggle: (sourceId: string, isSelected: boolean) => void;
}

export function SourceListItem({ source, onToggle }: SourceListItemProps) {
  const { t } = useTranslation("workspace");

  const STATUS_LABEL: Record<SourceStatus, string | null> = {
    [SourceStatus.PROCESSED]: null,
    [SourceStatus.PENDING]: t("processing"),
    [SourceStatus.FAILED]: t("sourceError"),
  };

  const config = SOURCE_TYPE_CONFIG[source.type];
  const Icon = config.icon;
  const isProcessed = source.status === SourceStatus.PROCESSED;
  const isActive = source.includedInContext && isProcessed;
  const statusLabel = STATUS_LABEL[source.status];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border p-3 transition-all",
        !isProcessed && "opacity-60",
        isActive
          ? cn(config.activeBg, config.activeBorder)
          : "border-border/40 bg-muted/10 hover:bg-muted/20 hover:border-border/60",
      )}
    >
      <div className="flex items-center gap-2.5">
        <div
          className={cn(
            "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl transition-colors",
            isActive ? config.iconBg : "bg-muted/40",
          )}
        >
          {source.status === SourceStatus.PENDING ? (
            <Loader2 className="text-muted-foreground/60 h-4 w-4 animate-spin" />
          ) : (
            <Icon
              className={cn(
                "h-4 w-4",
                isActive ? config.iconColor : "text-muted-foreground/60",
              )}
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "truncate text-xs leading-snug font-medium",
              isActive ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {source.title}
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            <span
              className={cn(
                "rounded px-1 py-0.5 text-[9px] leading-none font-semibold",
                isActive
                  ? cn(config.iconBg, config.iconColor)
                  : "bg-muted/50 text-muted-foreground/50",
              )}
            >
              {config.label}
            </span>
            {source.size && (
              <span className="text-muted-foreground/40 text-[10px]">{source.size}</span>
            )}
            {statusLabel && (
              <span
                className={cn(
                  "text-[10px] font-medium",
                  source.status === SourceStatus.FAILED
                    ? "text-destructive"
                    : "text-muted-foreground/50",
                )}
              >
                {statusLabel}
              </span>
            )}
          </div>
        </div>

        <Switch
          size="sm"
          aria-label={source.title}
          checked={isActive}
          disabled={!isProcessed}
          onCheckedChange={(checked) => onToggle(source.id, checked)}
        />
      </div>
    </div>
  );
}
