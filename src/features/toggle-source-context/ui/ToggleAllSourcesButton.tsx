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
  return (
    <div className="border-border/50 flex items-center justify-between border-b px-4 py-2">
      <span className="text-muted-foreground/60 text-xs">
        {selectedCount} из {totalCount} в контексте
      </span>
      <button
        onClick={() => onToggleAll(!allSelected)}
        className={`text-xs font-medium transition-colors ${
          allSelected
            ? "text-primary"
            : "text-muted-foreground/60 hover:text-muted-foreground"
        }`}
      >
        {allSelected ? "Снять все" : "Выбрать все"}
      </button>
    </div>
  );
}
