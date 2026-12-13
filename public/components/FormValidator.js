class FormValidator {
    validationConfig;
    form;
    inputs;
    submitButton;
    validationEnabled = false;
    constructor(validationConfig, form) {
        this.validationConfig = validationConfig;
        this.form = form;
        this.inputs = Array.from(form.querySelectorAll(validationConfig.inputSelector));
        this.submitButton = form.querySelector(validationConfig.submitButtonSelector);
    }
    showInputError(inputElement) {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`);
        inputElement.classList.add(this.validationConfig.inputErrorClass);
        errorElement.textContent = inputElement.validationMessage;
        errorElement.classList.add(this.validationConfig.errorClass);
    }
    ;
    hideInputError(inputElement) {
        const errorElement = this.form.querySelector(`#${inputElement.id}-error`);
        inputElement.classList.remove(this.validationConfig.inputErrorClass);
        errorElement.textContent = "";
        errorElement.classList.remove(this.validationConfig.errorClass);
    }
    ;
    hasInvalidInput(inputList) {
        return inputList.some((input) => !input.validity.valid);
    }
    toggleButtonState() {
        const isInvalid = this.hasInvalidInput(this.inputs);
        this.submitButton.classList.toggle(this.validationConfig.inactiveButtonClass, isInvalid);
        this.submitButton.disabled = isInvalid;
    }
    checkInputValidity(input) {
        !input.validity.valid ? this.showInputError(input) : this.hideInputError(input);
        // if (!input.validity.valid) {
        //     this.showInputError(input);
        // } else {
        //     this.hideInputError(input);
        // }    
    }
    setEventListeners() {
        this.inputs.forEach((input) => {
            input.addEventListener("input", (evt) => {
                this.checkInputValidity(input);
                this.toggleButtonState();
            });
        });
    }
    resetValidationForm() {
        this.inputs.forEach((input) => this.hideInputError(input));
        this.toggleButtonState();
    }
    enableValidation() {
        if (!this.validationEnabled) {
            this.setEventListeners();
            this.validationEnabled = true;
        }
        this.resetValidationForm();
    }
}
export {};
//# sourceMappingURL=FormValidator.js.map