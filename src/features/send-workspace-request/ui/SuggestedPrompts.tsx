import { SUGGESTED_PROMPTS } from "../model/consts/suggestedPrompts";

interface SuggestedPromptsProps {
  onSelect: (text: string) => void;
}

export function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  return (
    <div className="hide-scrollbar mb-3 flex gap-2 overflow-x-auto">
      {SUGGESTED_PROMPTS.map(({ text, icon }) => (
        <button
          key={text}
          onClick={() => onSelect(text)}
          className="border-border/60 bg-muted/30 text-muted-foreground hover:border-border hover:bg-muted/50 hover:text-foreground flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium whitespace-nowrap backdrop-blur-md transition-all"
        >
          <span>{icon}</span>
          {text}
        </button>
      ))}
    </div>
  );
}
