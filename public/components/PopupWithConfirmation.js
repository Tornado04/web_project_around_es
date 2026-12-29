import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";
export class PopupWithConfirmation extends Popup {
    confirmButton;
    confirmAction = null;
    constructor(selector) {
        super(selector);
        this.confirmButton = this.popup.querySelector(popup.selectors.saveBtn);
    }
    open(confirmAction) {
        if (confirmAction) {
            this.confirmAction = confirmAction;
        }
        super.open();
    }
    close() {
        super.close();
        this.confirmAction = null;
    }
    setEventListeners() {
        this.confirmButton.addEventListener("click", this.handleConfirm);
        super.setEventListeners();
    }
    handleConfirm = async () => {
        const confirmAction = this.confirmAction;
        if (!confirmAction) {
            return;
        }
        this.confirmButton.disabled = true;
        try {
            await confirmAction();
            this.close();
        }
        catch (error) {
            console.error("No se pudo completar la eliminación:", error);
        }
        finally {
            this.confirmButton.disabled = false;
        }
    };
}
