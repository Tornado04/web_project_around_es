
// Clase Popup

import { popup } from "../utils/selectors.js";

export abstract class Popup{
    protected popup!: HTMLElement;

    constructor(popupSelector: string){
        this.popup = document.querySelector(popupSelector) as HTMLElement;
    }

    public open():void{
        this.popup.classList.add(popup.classes.opened);
        document.addEventListener("keydown", this.handleEscClose);
    }

    public close():void{
        this.popup.classList.remove(popup.classes.opened);
        document.removeEventListener("keydown", this.handleEscClose);
    }

    private handleEscClose = (evt: KeyboardEvent):void => {
        if (evt.key === "Escape") {
            this.close();
        }
    }

    public setEventListeners():void {
        const popupCloseBtn = this.popup.querySelector(popup.selectors.closeBtn) as HTMLButtonElement;        
        popupCloseBtn.addEventListener("click", () => {this.close()});        
        
        this.popup.addEventListener("click", (evt: MouseEvent) => {
            if (evt.target === evt.currentTarget) {
                this.close();
            }    
        });
    }

}