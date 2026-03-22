import { useTranslation } from "react-i18next";

interface ToggleAllSourcesButtonProps {
  selectedCount: number;
  totalCount: number;
  allSelected: boolean;
  onToggleAll: (isSelected: boolean) => void;
}

export function ToggleAllSourcesButton({
  selectedCount,
  totalCount,
  allSelected,
  onToggleAll,
}: ToggleAllSourcesButtonProps) {
  const { t } = useTranslation("workspace");

  return (
    <div className="border-border/50 flex items-center justify-between border-b px-4 py-2">
      <span className="text-muted-foreground/60 text-xs">
        {t("inContext", { selected: selectedCount, total: totalCount })}
      </span>
      <button
        onClick={() => onToggleAll(!allSelected)}
        className={`text-xs font-medium transition-colors ${
          allSelected
            ? "text-primary"
            : "text-muted-foreground/60 hover:text-muted-foreground"
        }`}
      >
        {allSelected ? t("deselectAll") : t("selectAll")}
      </button>
    </div>
  );
}
