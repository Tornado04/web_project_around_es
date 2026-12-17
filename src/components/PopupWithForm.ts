
// Clase PopupWithForm

import type { FormValues, handleFormSubmit } from "../types/types.js";
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";

export class PopupWithForm extends Popup{
    private element!: HTMLFormElement;
    private handleFormSubmit: handleFormSubmit
    private inputList: NodeListOf<HTMLInputElement>;

    constructor(selector: string, handleFormSubmit: handleFormSubmit){
        super(selector);
        this.handleFormSubmit = handleFormSubmit;
        this.element = this.popup.querySelector(popup.selectors.form) as HTMLFormElement;
        this.inputList = this.element.querySelectorAll(popup.selectors.inputs);
    }

    public setEventListeners(): void {
        this.element.addEventListener("submit", this.handleSubmit);
        super.setEventListeners();
    }

    private handleSubmit = (evt: SubmitEvent): void => {
        evt.preventDefault();
        this.handleFormSubmit(this.getInputValues());
    };

    private getInputValues(): FormValues {
        const formValues: FormValues = {};
        this.inputList.forEach((input) => {
            formValues[input.name] = input.value; 
        });

        return formValues;
    }

    public close():void{
        super.close();
        this.element.reset(); 
    }

}