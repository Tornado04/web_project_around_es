
// Clase PopupWithImage

import type { CardData } from "../types/types.js";
import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";

export class PopupWithImage extends Popup{
    private caption: HTMLElement; 
    private image: HTMLImageElement;

    constructor(selector: string){
        super(selector);
        this.image = this.popup.querySelector(popup.selectors.image) as HTMLImageElement;
        this.caption = this.popup.querySelector(popup.selectors.caption) as HTMLElement;
    }

    public open(carData?: CardData): void {
        if(carData){
            this.caption.textContent = carData.name;
            this.image.alt = carData.name;
            this.image.src = carData.link;
        }else{
            this.caption.textContent = "Sin título";
            this.image.alt = "Sin título";
            this.image.src = "./images/placeholder.jpg";
        }

        super.open();
    }
}