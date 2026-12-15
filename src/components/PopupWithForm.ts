
// Clase PopupWithForm

import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js"


interface FormValues {
  [key: string]: string; 
}

type handleFormSubmit = (data: FormValues) =>void;

export class PopupWithForm extends Popup{
    private handleFormSubmit: handleFormSubmit;
    private element!: HTMLFormElement;
    private inputList: NodeListOf<HTMLInputElement>;

    constructor(selector: string, handleFormSubmit: handleFormSubmit){
        super(selector);
        this.handleFormSubmit = handleFormSubmit;
        this.element = this.popup.querySelector(popup.selectors.form)!;
        this.inputList = this.element.querySelectorAll(popup.selectors.inputs)!;
    }

    public setEventListeners(): void {
        this.element.addEventListener("submit", this.handleSubmit);
    }

    private handleSubmit = (evt: SubmitEvent): void => {
        evt.preventDefault();
        this.handleFormSubmit(this.getInputValues());
        this.element.reset(); 
    };

    private getInputValues(): FormValues {
        const formValues: FormValues = {};
        this.inputList.forEach((input) => {
        formValues[input.name] = input.value; 
        });

        return formValues;
    }

    public close():void{

    }

}