// Clase PopupWithForm
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    form;
    handleFormSubmit;
    inputList;
    constructor(selector, handleFormSubmit) {
        super(selector);
        this.handleFormSubmit = handleFormSubmit;
        this.form = this.popup.querySelector(popup.selectors.form);
        this.inputList = this.form.querySelectorAll(popup.selectors.inputs);
    }
    setEventListeners() {
        this.form.addEventListener("submit", this.handleSubmit);
        super.setEventListeners();
    }
    handleSubmit = (evt) => {
        evt.preventDefault();
        this.handleFormSubmit(this.getInputValues());
    };
    getInputValues() {
        const formValues = {};
        this.inputList.forEach((input) => {
            formValues[input.name] = input.value;
        });
        return formValues;
    }
    close() {
        super.close();
        this.form.reset();
    }
}
