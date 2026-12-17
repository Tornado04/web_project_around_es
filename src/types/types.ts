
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

export interface CardData{
    name?: string;
    link?: string
}

export interface UserData{
  title: string;
  description: string;
}


