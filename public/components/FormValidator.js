// Clase FormValidator
export class FormValidator {
    config;
    form;
    inputs;
    submitButton;
    constructor(config, form) {
        this.config = config;
        this.form = form;
        this.inputs = Array.from(form.querySelectorAll(config.selectors.inputs));
        this.submitButton = form.querySelector(config.selectors.submitButton);
    }
    setEventListeners() {
        this.inputs.forEach((input) => {
            input.addEventListener("input", (evt) => {
                this.checkInputValidity(input);
                this.toggleButtonState();
            });
        });
    }
    checkInputValidity(input) {
        !input.validity.valid ? this.showInputError(input) : this.hideInputError(input);
    }
    toggleButtonState() {
        const isInvalid = this.hasInvalidInput(this.inputs);
        this.submitButton.classList.toggle(this.config.classes.inactiveButton, isInvalid);
        this.submitButton.disabled = isInvalid;
    }
    hasInvalidInput(inputList) {
        return inputList.some((input) => !input.validity.valid);
    }
    showInputError(inputElement) {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`);
        inputElement.classList.add(this.config.classes.inputError);
        errorElement.textContent = inputElement.validationMessage;
        errorElement.classList.add(this.config.classes.error);
    }
    ;
    hideInputError(inputElement) {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`);
        inputElement.classList.remove(this.config.classes.inputError);
        errorElement.textContent = "";
        errorElement.classList.remove(this.config.classes.error);
    }
    ;
    resetValidationForm() {
        this.inputs.forEach((input) => this.hideInputError(input));
        this.toggleButtonState();
    }
    enableValidation() {
        this.setEventListeners();
    }
}
