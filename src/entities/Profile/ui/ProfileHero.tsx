import { useTranslation } from "react-i18next";
import Badge from "@/shared/ui/Badge/Badge";
import { ProfileAvatar } from "./ProfileAvatar";
import type { Profile } from "../model/types/profile";
import type { ReactNode } from "react";

type ProfileHeroProps = {
  profile: Profile;
  photoUrl?: string | null;
  avatarAction?: ReactNode;
  tags?: string[];
  label?: string;
};

export function ProfileHero(props: ProfileHeroProps) {
  const { t } = useTranslation("profile");
  const { profile, photoUrl, avatarAction, tags = [], label: labelProp } = props;
  const label = labelProp ?? t("profile");

  const fullName = `${profile.name} ${profile.surname}`.trim() || t("noName");

  return (
    <section className="border-border/70 bg-card overflow-hidden rounded-[32px] border">
      <div className="bg-brand-gradient text-brand-gradient-foreground relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.36),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.18),transparent_28%)]" />

        <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-4">
            <ProfileAvatar
              src={photoUrl}
              fullName={fullName}
              overlay={avatarAction}
            />

            <div className="min-w-0 pt-1">
              <p className="text-primary-foreground/80 text-sm">{t("myProfile")}</p>
              <h1 className="mt-1 truncate text-2xl font-semibold sm:text-3xl">
                {fullName}
              </h1>
              <p className="text-primary-foreground/85 mt-1 text-sm">{label}</p>
              <p className="text-primary-foreground/75 mt-4 text-sm">
                ID: {profile.profileId}
              </p>
            </div>
          </div>

          {tags.length ? (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  className="border-white/28 bg-white/24 text-white dark:border-white/14 dark:bg-white/12 dark:text-white"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
