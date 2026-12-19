import { memo } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import {
  ProfileHero,
  ProfileHeroSkeleton,
  isProfileNotFoundError,
  useProfileQuery,
} from "@/entities/Profile";
import { useUserStore } from "@/entities/User";
import {
  EditableProfileCard,
  EditableProfileCardError,
  EditableProfileCardSkeleton,
  useEditableProfile,
} from "@/features/EditableProfileCard";
import { useProfilePhoto, PhotoUploadZone } from "@/features/ProfilePhotoUpload";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { CreateProfileView } from "./CreateProfileView";

const ProfilePage = () => {
  const { t } = useTranslation("profile");
  const { id } = useParams<{ id: string }>();
  const authData = useUserStore((state) => state.authData);
  const isOwner = authData?.id === id;

  const { data: profile, isLoading, error, refetch } = useProfileQuery(id ?? "");

  const isNotFound = isProfileNotFoundError(error);
  const profileExists = !!profile && !isLoading && !isNotFound;

  const edit = useEditableProfile({
    profile: profile ?? undefined,
    profileId: id ?? "",
    mode: "edit",
  });

  const photo = useProfilePhoto({
    profileId: id ?? "",
    enabled: profileExists,
  });

  if (!id || (error && !isNotFound) || (!isLoading && !isNotFound && !profile)) {
    return (
      <ContentContainer
        size="xl"
        className="py-6 sm:py-8 lg:py-10"
      >
        <EditableProfileCardError onRetry={id ? refetch : undefined} />
      </ContentContainer>
    );
  }

  if (isLoading) {
    return (
      <ContentContainer
        size="xl"
        className="py-6 sm:py-8 lg:py-10"
      >
        <div className="grid gap-6">
          <ProfileHeroSkeleton />
          <EditableProfileCardSkeleton />
        </div>
      </ContentContainer>
    );
  }

  if (isNotFound) {
    return isOwner ? (
      <CreateProfileView profileId={id} />
    ) : (
      <ContentContainer
        size="xl"
        className="py-6 sm:py-8 lg:py-10"
      >
        <p role="status">{t("profileNotFound")}</p>
      </ContentContainer>
    );
  }

  return (
    <ContentContainer
      size="xl"
      className="py-6 sm:py-8 lg:py-10"
    >
      <div className="grid gap-6">
        <ProfileHero
          profile={profile!}
          photoUrl={photo.photoUrl}
          label={isOwner ? t("yourAccount") : t("memberAccount")}
          avatarAction={
            isOwner && edit.isEditing ? (
              <PhotoUploadZone
                isUploading={photo.isUploading}
                error={photo.fileError}
                fileInputRef={photo.fileInputRef}
                onPickFile={photo.openFilePicker}
                onFileChange={photo.handleFileChange}
              />
            ) : undefined
          }
        />

        <EditableProfileCard
          form={edit.form}
          isEditing={edit.isEditing}
          isSubmitting={edit.isSubmitting}
          canEdit={isOwner}
          serverError={edit.serverError}
          onSubmit={edit.handleFormSubmit}
          onEdit={edit.handleEdit}
          onCancel={edit.handleCancel}
        />
      </div>
    </ContentContainer>
  );
};

export default memo(ProfilePage);
