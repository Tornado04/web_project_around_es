// Clase PopupWithForm
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    form;
    handleFormSubmit;
    inputList;
    submitButton;
    submitButtonText;
    constructor(selector, handleFormSubmit) {
        super(selector);
        this.handleFormSubmit = handleFormSubmit;
        this.form = this.popup.querySelector(popup.selectors.form);
        this.inputList = this.form.querySelectorAll(popup.selectors.inputs);
        this.submitButton = this.form.querySelector(popup.selectors.saveBtn);
        this.submitButtonText = this.submitButton.textContent ?? "";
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
    setSubmitButtonLoading(isLoading) {
        this.submitButton.textContent = isLoading
            ? "Guardando..."
            : this.submitButtonText;
        this.submitButton.disabled = isLoading;
        this.submitButton.classList.toggle("popup__button_disabled", isLoading);
    }
    close() {
        super.close();
        this.form.reset();
    }
}
