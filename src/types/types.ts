
// Tipos e Interfaces

export interface FormValidationConfig{
    selectors: {
        inputs: string,
        submitButton: string
    },
    classes: {
        inactiveButton: string,
        inputError: string,
        error: string
    }
}

export interface FormValues {
  [key: string]: string; 
}

export interface CardFormData{
    name?: string;
    link?: string
}

export interface CardRequestData {
  name: string;
  link: string;
}

export interface CardData extends CardRequestData {
  _id: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface UserFormData{
  title: string;
  description: string;
}

export interface UserProfileFormData {
  name: string;
  about: string;
}

export interface UserData extends UserProfileFormData {
  _id: string;
  avatar: string;
  cohort: string;
}

export interface AvatarFormData {
  avatar: string;
}


