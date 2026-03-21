import { Sparkles } from "lucide-react";

export function EmptyHistory() {
  return (
    <div className="py-16 text-center">
      <div className="bg-primary/10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl">
        <Sparkles className="text-primary h-7 w-7" />
      </div>
      <h3 className="text-foreground/70 mb-2 font-bold">Начните диалог</h3>
      <p className="text-muted-foreground/60 mx-auto max-w-xs text-sm">
        Задайте вопрос по загруженным источникам или выберите одну из подсказок ниже
      </p>
    </div>
  );
}
