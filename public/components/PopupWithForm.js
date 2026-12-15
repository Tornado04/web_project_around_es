// Clase PopupWithForm
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    handleFormSubmit;
    element;
    inputList;
    constructor(selector, handleFormSubmit) {
        super(selector);
        this.handleFormSubmit = handleFormSubmit;
        this.element = this.popup.querySelector(popup.selectors.form);
        this.inputList = this.element.querySelectorAll(popup.selectors.inputs);
    }
    setEventListeners() {
        this.element.addEventListener("submit", this.handleSubmit);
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
        this.element.reset();
        super.close();
    }
}
