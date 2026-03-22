import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";

interface SourceSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SourceSearchInput({ value, onChange }: SourceSearchInputProps) {
  const { t } = useTranslation("workspace");

  return (
    <div className="border-border/50 border-b px-3 py-2.5">
      <div className="border-border/60 focus-within:border-border bg-muted/30 flex items-center gap-2 rounded-xl border px-3 transition-colors">
        <Search className="text-muted-foreground/40 h-3.5 w-3.5 flex-shrink-0" />
        <input
          id="source-search"
          name="source-search"
          type="text"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t("searchSources")}
          className="text-foreground placeholder:text-muted-foreground/40 flex-1 bg-transparent py-2.5 text-xs focus:outline-none"
        />
      </div>
    </div>
  );
}
