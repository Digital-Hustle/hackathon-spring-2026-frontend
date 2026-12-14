import { useTranslation } from "react-i18next";
import { ProfileAvatar } from "./ProfileAvatar";
import type { Profile } from "../model/types/profile";
import type { ReactNode } from "react";

type ProfileHeroProps = {
  profile: Profile;
  photoUrl?: string | null;
  avatarAction?: ReactNode;
  label?: string;
};

export function ProfileHero(props: ProfileHeroProps) {
  const { t } = useTranslation("profile");
  const { profile, photoUrl, avatarAction, label: labelProp } = props;
  const label = labelProp ?? t("profile");

  const fullName = `${profile.name} ${profile.surname}`.trim() || t("noName");

  return (
    <section className="bg-card flex items-center gap-4 rounded-xl border p-5 sm:gap-6 sm:p-6">
      <ProfileAvatar
        src={photoUrl}
        fullName={fullName}
        overlay={avatarAction}
      />
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold break-words">{fullName}</h1>
        <p className="text-muted-foreground mt-1 text-sm">{label}</p>
      </div>
    </section>
  );
}
