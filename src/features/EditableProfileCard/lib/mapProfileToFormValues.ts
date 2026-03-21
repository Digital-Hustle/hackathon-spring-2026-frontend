import type { Profile } from "@/entities/Profile";
import type { EditableProfileFormValues } from "../model/types/editableProfileFormValues";

export const mapProfileToFormValues = (profile: Profile): EditableProfileFormValues => ({
  name: profile.name ?? "",
  surname: profile.surname ?? "",
  dateOfBirth: profile.dateOfBirth ?? "",
});
