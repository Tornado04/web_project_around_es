
// Clase FormValidator

import type { FormValidationConfig } from "../types/types.js";

export class FormValidator{
    private inputs: HTMLInputElement[];
    private submitButton: HTMLButtonElement;
    
    constructor(private config: FormValidationConfig, private form: HTMLFormElement){
        this.inputs = Array.from(form.querySelectorAll<HTMLInputElement>(config.selectors.inputs));
        this.submitButton = form.querySelector(config.selectors.submitButton) as HTMLButtonElement;
    }

    private setEventListeners():void {
        this.inputs.forEach((input) => {
            input.addEventListener("input", (evt: InputEvent) => {
            this.checkInputValidity(input);
            this.toggleButtonState();
            }); 
        });
    }

    private checkInputValidity(input: HTMLInputElement):void {
        !input.validity.valid ? this.showInputError(input) : this.hideInputError(input);
    }

    private toggleButtonState() {
        const isInvalid = this.hasInvalidInput(this.inputs);
        this.submitButton.classList.toggle(this.config.classes.inactiveButton, isInvalid);
        this.submitButton.disabled = isInvalid;
    }

    private hasInvalidInput(inputList:HTMLInputElement[]):boolean {
        return inputList.some((input) => !input.validity.valid);
    }

    private showInputError (inputElement: HTMLInputElement):void {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`)!;
        inputElement.classList.add(this.config.classes.inputError);
        errorElement.textContent = inputElement.validationMessage;
        errorElement.classList.add(this.config.classes.error);
    };

    private hideInputError (inputElement:HTMLInputElement):void {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`)!;
        inputElement.classList.remove(this.config.classes.inputError);
        errorElement.textContent = "";
        errorElement.classList.remove(this.config.classes.error);
    };

    public resetValidationForm():void {
        this.inputs.forEach((input) => this.hideInputError(input));
        this.toggleButtonState();
    }

    public enableValidation():void {
        this.setEventListeners();
    }

}