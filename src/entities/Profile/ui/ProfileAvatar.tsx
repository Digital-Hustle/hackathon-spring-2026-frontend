import { User2 } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import type { ReactNode } from "react";

type ProfileAvatarVariant = "hero" | "card";

type ProfileAvatarProps = {
  src?: string | null;
  fullName: string;
  overlay?: ReactNode;
  variant?: ProfileAvatarVariant;
};

const containerVariants: Record<ProfileAvatarVariant, string> = {
  hero: "border-white/20 bg-white/10 backdrop-blur",
  card: "border-border bg-muted",
};

const iconVariants: Record<ProfileAvatarVariant, string> = {
  hero: "text-primary-foreground/90",
  card: "text-muted-foreground",
};

export function ProfileAvatar(props: ProfileAvatarProps) {
  const { src, fullName, overlay, variant = "hero" } = props;

  return (
    <div
      className={cn(
        "relative h-28 w-28 overflow-hidden rounded-[30px] border",
        containerVariants[variant],
      )}
    >
      {src ? (
        <img
          src={src}
          alt={fullName}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <User2 className={cn("h-11 w-11", iconVariants[variant])} />
        </div>
      )}

      {overlay}
    </div>
  );
}
