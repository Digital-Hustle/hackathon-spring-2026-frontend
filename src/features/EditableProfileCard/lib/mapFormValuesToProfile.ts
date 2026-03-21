import type { Profile } from "@/entities/Profile";
import type { EditableProfileFormValues } from "../model/types/editableProfileFormValues";

type MapFormValuesToUpdatePayloadParams = {
  profile: Profile;
  values: EditableProfileFormValues;
};

export const mapFormValuesToUpdatePayload = ({
  profile,
  values,
}: MapFormValuesToUpdatePayloadParams): Profile => ({
  ...profile,
  name: values.name.trim(),
  surname: values.surname.trim(),
  dateOfBirth: values.dateOfBirth || null,
});

type MapFormValuesToCreatePayloadParams = {
  profileId: string;
  values: EditableProfileFormValues;
};

export const mapFormValuesToCreatePayload = ({
  profileId,
  values,
}: MapFormValuesToCreatePayloadParams): Profile => ({
  profileId,
  name: values.name.trim(),
  surname: values.surname.trim(),
  dateOfBirth: values.dateOfBirth || null,
});
