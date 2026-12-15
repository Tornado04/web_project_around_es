// Clase PopupWithImage
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    caption;
    image;
    constructor(selector) {
        super(selector);
        this.image = this.popup.querySelector(popup.selectors.image);
        this.caption = this.popup.querySelector(popup.selectors.imageCaption);
    }
    open(carData) {
        this.image.alt = carData?.name || "Sin título";
        this.caption.textContent = carData?.name || "Sin título";
        this.image.src = carData?.link || "./images/placeholder.jpg";
        super.open();
    }
}
