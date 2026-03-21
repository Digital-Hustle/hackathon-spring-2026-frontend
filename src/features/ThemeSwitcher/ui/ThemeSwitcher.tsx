import { Moon, Sun, Monitor } from "lucide-react";
import { memo } from "react";

import { ThemeMode } from "@/app/providers/ThemeProvider/lib/ThemeContext.ts";
import { useTheme } from "@/app/providers/ThemeProvider/lib/useTheme.ts";
import { cn } from "@/shared/lib/utils.ts";
import { Button } from "@/shared/ui/Button/Button.tsx";

interface ThemeSwitcherProps {
  className?: string;
}

export const ThemeSwitcher = memo(({ className }: ThemeSwitcherProps) => {
  const { themeMode, cycleTheme } = useTheme();

  const Icon =
    themeMode === ThemeMode.LIGHT ? Sun : themeMode === ThemeMode.DARK ? Moon : Monitor;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      aria-label="Переключить тему"
      onClick={cycleTheme}
      className={cn(className)}
    >
      <Icon className="size-5" />
    </Button>
  );
});

// import { Moon, Sun, Monitor } from "lucide-react";
// import { memo } from "react";
//
// import { ThemeMode } from "@/app/providers/ThemeProvider/lib/ThemeContext";
// import { useTheme } from "@/app/providers/ThemeProvider/lib/useTheme.ts";
//
// interface ThemeSwitcherProps {
//   className?: string;
// }
//
// const ThemeSwitcher = memo(({ className }: ThemeSwitcherProps) => {
//   const { themeMode, cycleTheme } = useTheme();
//
//   const Icon =
//     themeMode === ThemeMode.LIGHT ? Sun : themeMode === ThemeMode.DARK ? Moon : Monitor;
//
//   return (
//     <button
//       type="button"
//       aria-label="Toggle theme"
//       onClick={cycleTheme}
//       className={[
//         "inline-flex h-10 w-10 items-center justify-center rounded-md",
//         "bg-transparent hover:bg-black/5 dark:hover:bg-white/10",
//         "transition-colors",
//         "focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:outline-none dark:focus-visible:ring-white/20",
//         "text-[rgb(var(--fg))]",
//         className,
//       ]
//         .filter(Boolean)
//         .join(" ")}
//     >
//       <Icon className="h-5 w-5" />
//     </button>
//   );
// });
//
// export default ThemeSwitcher;
