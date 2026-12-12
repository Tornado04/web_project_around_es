import type { defaultFormConfig } from "../types/types";


class FormValidator{
    private readonly objConfig: defaultFormConfig;
    private inputs: HTMLInputElement[];
    private submitButton: HTMLButtonElement;
    private validationEnabled: boolean = false;
    private form: HTMLFormElement;

    constructor(objConfig: defaultFormConfig, form: HTMLFormElement){
        this.objConfig = objConfig;
        this.form = form;
        this.inputs = Array.from(form.querySelectorAll<HTMLInputElement>(objConfig.inputSelector));
        this.submitButton = form.querySelector<HTMLButtonElement>(objConfig.submitButtonSelector)!;
    }

    private showInputError = (inputElement: HTMLInputElement): void => {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`)!;
        inputElement.classList.add(this.objConfig.inputErrorClass);
        errorElement.textContent = inputElement.validationMessage;
        errorElement.classList.add(this.objConfig.errorClass);
    };

    private hideInputError = (inputElement:HTMLInputElement):void => {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`)!;
        inputElement.classList.remove(this.objConfig.inputErrorClass);
        errorElement.textContent = "";
        errorElement.classList.remove(this.objConfig.errorClass);
    };

    private hasInvalidInput(inputList:HTMLInputElement[]):boolean {
        return Array.from(inputList).some((input) => !input.validity.valid);
    }

    private toggleButtonState() {
        const isInvalid = this.hasInvalidInput(this.inputs);
        this.submitButton.classList.toggle(this.objConfig.inactiveButtonClass, isInvalid);
        this.submitButton.disabled = isInvalid;
    }

    // private getInputElements(modal:HTMLElement):HTMLInputElement[] {
    //     return Array.from(modal.querySelectorAll(this.objConfig.inputSelector));
    // }

    private getBtnElement(modal:HTMLElement):HTMLButtonElement {
        return modal.querySelector(this.objConfig.submitButtonSelector)!;
    }

    private checkInputValidity(input: HTMLInputElement):void{
        if (!input.validity.valid) {
            this.showInputError(input);
        } else {
            this.hideInputError(input);
        }    
    }

    public setEventListeners():void {
        // const inputs = this.getInputElements(modal);
        this.inputs.forEach((input) => {
            input.addEventListener("input", (evt: Event)=> {
            this.checkInputValidity(input);
            this.toggleButtonState();
            }); 
        });
    }

    public resetValidationForm():void {
        // const inputs = this.getInputElements(modal);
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