
// Clase PopupWithImage

import type { CardFormData } from "../types/types.js";
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";

export class PopupWithImage extends Popup{
    private caption: HTMLElement; 
    private image: HTMLImageElement;

    constructor(selector: string){
        super(selector);
        this.image = this.popup.querySelector(popup.selectors.image) as HTMLImageElement;
        this.caption = this.popup.querySelector(popup.selectors.imageCaption) as HTMLElement;
    }

    public open(carData?: CardFormData): void {        
        this.image.alt = carData?.name || "Sin título";
        this.caption.textContent = carData?.name || "Sin título";
        this.image.src = carData?.link || "./images/placeholder.jpg";
        super.open();
    }
}