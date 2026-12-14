// Clase Popup
import { popup } from "../utils/selectors";
export class Popup {
    selector;
    popup;
    constructor(selector) {
        this.selector = selector;
        this.popup = document.querySelector(selector);
    }
    open() {
        this.popup.classList.add(popup.classes.opened);
        document.addEventListener("keydown", this.handleEscClose);
    }
    close() {
        this.popup.classList.remove(popup.classes.opened);
        document.removeEventListener("keydown", this.handleEscClose);
    }
    handleEscClose(evt) {
        if (evt.key === "Escape") {
            this.close();
        }
    }
    setEventListeners() {
        const popupCloseBtn = this.popup.querySelector(popup.selectors.closeBtn);
        popupCloseBtn.addEventListener("click", () => { this.close(); });
        this.popup.addEventListener("click", (evt) => {
            if (evt.target === evt.currentTarget) {
                this.close();
            }
        });
    }
}
