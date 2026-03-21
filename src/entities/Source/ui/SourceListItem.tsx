import { cn } from "@/shared/lib/utils";
import { Switch } from "@/shared/ui/Switch/Switch";
import { SOURCE_TYPE_CONFIG } from "../model/consts/sourceTypeConfig";
import type { Source } from "../model/types/source";

interface SourceListItemProps {
  source: Source;
  onToggle: (sourceId: string, isSelected: boolean) => void;
}

export function SourceListItem({ source, onToggle }: SourceListItemProps) {
  const config = SOURCE_TYPE_CONFIG[source.type];
  const Icon = config.icon;
  const isActive = source.includedInContext;

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border p-3 transition-all",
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
          <Icon
            className={cn(
              "h-4 w-4",
              isActive ? config.iconColor : "text-muted-foreground/60",
            )}
          />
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
          </div>
        </div>

        <Switch
          size="sm"
          checked={isActive}
          onCheckedChange={(checked) => onToggle(source.id, checked)}
        />
      </div>
    </div>
  );
}
