import { Globe } from "lucide-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/shared/lib/utils.ts";
import { Button } from "@/shared/ui/Button/Button.tsx";

interface LangSwitcherProps {
  className?: string;
}

export const LangSwitcher = memo(({ className }: LangSwitcherProps) => {
  const { i18n } = useTranslation();

  const toggleLang = async () => {
    i18n.changeLanguage(i18n.language === "ru" ? "en" : "ru");
  };

  // const currentLang = i18n.language.startsWith("ru") ? "RU" : "EN";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      aria-label="Переключить язык"
      onClick={toggleLang}
      className={cn(className)}
    >
      <Globe className="size-5" />
    </Button>
  );
});
