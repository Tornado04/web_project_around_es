
// Tipos e Interfaces

export type handleFormSubmit = (data: FormValues) =>void;

export interface FormValidationConfig{
    inputSelector: string,
    submitButtonSelector: string,
    inactiveButtonClass: string,
    inputErrorClass: string,
    errorClass: string
}

export interface FormValues {
  [key: string]: string; 
}

export interface CardData{
    name?: string;
    link?: string
}

export interface UserData{
  title: string;
  description: string;
}


