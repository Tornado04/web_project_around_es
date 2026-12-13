
// Clase FormValidator

import type { FormValidationConfig } from "../types/types.js";

class FormValidator{
    private inputs: HTMLInputElement[];
    private submitButton: HTMLButtonElement;
    private validationEnabled: boolean = false;
    
    constructor(private validationConfig: FormValidationConfig, private form: HTMLFormElement){
        this.inputs = Array.from(form.querySelectorAll<HTMLInputElement>(validationConfig.inputSelector));
        this.submitButton = form.querySelector<HTMLButtonElement>(validationConfig.submitButtonSelector)!;
    }

    private showInputError (inputElement: HTMLInputElement): void {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`)!;
        inputElement.classList.add(this.validationConfig.inputErrorClass);
        errorElement.textContent = inputElement.validationMessage;
        errorElement.classList.add(this.validationConfig.errorClass);
    };

    private hideInputError (inputElement:HTMLInputElement):void {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`)!;
        inputElement.classList.remove(this.validationConfig.inputErrorClass);
        errorElement.textContent = "";
        errorElement.classList.remove(this.validationConfig.errorClass);
    };

    private hasInvalidInput(inputList:HTMLInputElement[]):boolean {
        return inputList.some((input) => !input.validity.valid);
    }

    private toggleButtonState() {
        const isInvalid = this.hasInvalidInput(this.inputs);
        this.submitButton.classList.toggle(this.validationConfig.inactiveButtonClass, isInvalid);
        this.submitButton.disabled = isInvalid;
    }

    private checkInputValidity(input: HTMLInputElement):void{
        !input.validity.valid ? this.showInputError(input) : this.hideInputError(input);
        // if (!input.validity.valid) {
        //     this.showInputError(input);
        // } else {
        //     this.hideInputError(input);
        // }    
    }

    public setEventListeners():void {
        this.inputs.forEach((input) => {
            input.addEventListener("input", (evt: Event)=> {
            this.checkInputValidity(input);
            this.toggleButtonState();
            }); 
        });
    }

    public resetValidationForm():void {
        this.inputs.forEach((input) => this.hideInputError(input));
        this.toggleButtonState();
    }

    public enableValidation(): void{
        if(!this.validationEnabled){
            this.setEventListeners();
            this.validationEnabled = true;
        }
        this.resetValidationForm();
    }

}