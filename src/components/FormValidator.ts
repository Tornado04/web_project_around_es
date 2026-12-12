import type { defaultFormConfig } from "../types/types";


class FormValidator{
    private readonly objConfig: defaultFormConfig;

    constructor(objConfig: defaultFormConfig, form: HTMLFormElement){
        this.objConfig = objConfig;
    }

    private showInputError = (inputElement: HTMLInputElement, errorMessage: string, modal:HTMLElement): void => {
        const errorElement = modal.querySelector(`#${inputElement.id}-error`)!;
        inputElement.classList.add(this.objConfig.inputErrorClass);
        errorElement.textContent = errorMessage;
        errorElement.classList.add(this.objConfig.errorClass);
    };

    private hideInputError = (inputElement:HTMLInputElement, modal:HTMLElement):void => {
        const errorElement = modal.querySelector(`#${inputElement.id}-error`)!;
        inputElement.classList.remove(this.objConfig.inputErrorClass);
        errorElement.textContent = "";
        errorElement.classList.remove(this.objConfig.errorClass);
    };

    private hasInvalidInput(inputList:HTMLInputElement[]):boolean {
        return Array.from(inputList).some((input) => !input.validity.valid);
    }

    private toggleButtonState(inputs:HTMLInputElement[], submitButton:HTMLButtonElement) {
        const isInvalid = this.hasInvalidInput(inputs);
        submitButton.classList.toggle(this.objConfig.inactiveButtonClass, isInvalid);
        submitButton.disabled = isInvalid;
    }

    private getInputElements(modal:HTMLElement):HTMLInputElement[] {
        return Array.from(modal.querySelectorAll(this.objConfig.inputSelector));
    }

    private getBtnElement(modal:HTMLElement):HTMLButtonElement {
        return modal.querySelector(this.objConfig.submitButtonSelector)!;
    }

    setEventListeners(modal:HTMLElement):void {
        const inputs = this.getInputElements(modal);
        inputs.forEach((input) => {
            input.addEventListener("input", ()=> {
            if (!input.validity.valid) {
                this.showInputError(input, input.validationMessage, modal);
            } else {
                this.hideInputError(input, modal);
            }
            this.toggleButtonState(inputs, this.getBtnElement(modal));
            });
        });
    }

    resetValidationForm(modal:HTMLElement):void {
        const inputs = this.getInputElements(modal);
        inputs.forEach((input) => this.hideInputError(input, modal));
        this.toggleButtonState(inputs, this.getBtnElement(modal));
    }

}