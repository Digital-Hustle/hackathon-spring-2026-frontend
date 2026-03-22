import { ChevronDown, User2 } from "lucide-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";

import { Link } from "react-router-dom";
import { useProfileQuery } from "@/entities/Profile";
import { useProfilePhotoQuery } from "@/entities/ProfilePhoto";
import { useUserStore } from "@/entities/User";
import { LangSwitcher } from "@/features/LangSwitcher";
import { LogoutButton } from "@/features/Logout";
import { ThemeSwitcher } from "@/features/ThemeSwitcher";
import logoSrc from "@/shared/assets/logo.svg";
import { getRouteMain, getRouteProfile } from "@/shared/const/router";
import { cn } from "@/shared/lib/utils.ts";
import { AppLink } from "@/shared/ui/AppLink/AppLink";

interface NavbarProps {
  className?: string;
}

export const Navbar = memo(({ className }: NavbarProps) => {
  const { t } = useTranslation("common");
  const authData = useUserStore((state) => state.authData);
  const profileId = authData?.id;

  const { data: profile } = useProfileQuery(profileId ?? "");
  const { data: photo } = useProfilePhotoQuery(profileId ?? "", !!profile);

  const avatar = photo?.url ?? null;
  const fullName = [profile?.name, profile?.surname].filter(Boolean).join(" ");

  return (
    <header
      className={cn(
        "border-border/60 bg-background/80 sticky top-0 z-30 border-b backdrop-blur-xl",
        className,
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4">
        <Link
          to={getRouteMain()}
          className="flex items-center gap-6"
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <img
              src={logoSrc}
              alt="obCidian"
              className="h-7 w-7 sm:h-10 sm:w-10"
            />
            <p className="text-foreground text-base font-bold tracking-tight sm:text-xl">
              ob<span className="text-primary">CIdian</span>
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <ThemeSwitcher className="size-8 sm:size-10 [&_svg]:size-4 sm:[&_svg]:size-5" />
          <LangSwitcher className="size-8 sm:size-10 [&_svg]:size-4 sm:[&_svg]:size-5" />

          {profileId ? (
            <>
              <AppLink
                to={getRouteProfile(profileId)}
                className="border-border/70 bg-card hover:bg-muted/50 flex items-center gap-3 rounded-2xl border px-2 py-2 transition"
              >
                <div className="bg-muted flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl">
                  {avatar ? (
                    <img
                      src={avatar}
                      alt={fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User2 className="text-muted-foreground h-5 w-5" />
                  )}
                </div>

                <div className="hidden min-w-0 text-left sm:block">
                  <p className="max-w-[140px] truncate text-sm font-medium">{fullName}</p>
                  <p className="text-muted-foreground text-xs">{t("openProfile")}</p>
                </div>

                <ChevronDown className="text-muted-foreground hidden h-4 w-4 shrink-0 sm:block" />
              </AppLink>

              <LogoutButton />
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
});
