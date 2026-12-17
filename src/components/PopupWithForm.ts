
// Clase PopupWithForm

import type { FormValues} from "../types/types.js";
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";

type handleFormSubmit = (data: FormValues) => void;

export class PopupWithForm extends Popup{
    private form!: HTMLFormElement;
    private handleFormSubmit: handleFormSubmit
    private inputList: NodeListOf<HTMLInputElement>;

    constructor(selector: string, handleFormSubmit: handleFormSubmit){
        super(selector);
        this.handleFormSubmit = handleFormSubmit;
        this.form = this.popup.querySelector(popup.selectors.form) as HTMLFormElement;
        this.inputList = this.form.querySelectorAll(popup.selectors.inputs);
    }

    public setEventListeners(): void {
        this.form.addEventListener("submit", this.handleSubmit);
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

    public close():void {
        super.close();
        this.form.reset(); 
    }

}