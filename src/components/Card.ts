
// Clase Card

import type { CardFormData } from "../types/types.js";
import { card } from "../utils/selectors.js";

type handleCardClick = (cardData: CardFormData) => void;

export class Card{
    private name: string;
    private link: string;
    private selector: string;
    private element!: HTMLElement;
    private handleCardClick: handleCardClick;

    constructor({name, link}: CardFormData, selector: string, handleCardClick: handleCardClick){
        this.name = name || "Sin titulo";
        this.link = link || "./images/placeholder.jpg";
        this.selector = selector;
        this.handleCardClick = handleCardClick;
    }

    private getTemplate():HTMLElement {
        const cardTemplate = document.querySelector(this.selector) as HTMLTemplateElement;
        const cardElement = cardTemplate.content.querySelector(card.selectors.card)!.cloneNode(true) as HTMLElement;
        return cardElement;
    }

    public generateCard():HTMLElement {
        this.element = this.getTemplate();
        this.setEventListeners();

        const cardImageElement = this.element.querySelector(card.selectors.image) as HTMLImageElement;
        const cardTitleElement = this.element.querySelector(card.selectors.title) as HTMLElement;
        cardImageElement.src = this.link;
        cardImageElement.alt = this.name;
        cardTitleElement.textContent = this.name;

        return this.element;
    }

    private setEventListeners():void {
        const cardLikeBtn = this.element.querySelector(card.selectors.likeBtn) as HTMLButtonElement;
        const cardDeleteBtn = this.element.querySelector(card.selectors.deleteBtn) as HTMLButtonElement;
        const cardImageElement = this.element.querySelector(card.selectors.image) as HTMLImageElement;

        cardLikeBtn.addEventListener("click", () => {
            cardLikeBtn.classList.toggle(card.classes.liked);
        });

        cardDeleteBtn.addEventListener("click", () => {
            this.element.remove();
        });

        cardImageElement.addEventListener("click", () => {
            this.handleCardClick({name : this.name,link : this.link});
        });
    }
}