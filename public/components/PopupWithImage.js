// Clase PopupWithImage
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    caption;
    image;
    constructor(selector) {
        super(selector);
        this.image = this.popup.querySelector(popup.selectors.image);
        this.caption = this.popup.querySelector(popup.selectors.caption);
    }
    open(carData) {
        if (carData) {
            this.caption.textContent = carData.name;
            this.image.alt = carData.name;
            this.image.src = carData.link;
        }
        else {
            this.caption.textContent = "Sin título";
            this.image.alt = "Sin título";
            this.image.src = "./images/placeholder.jpg";
        }
        super.open();
    }
}
