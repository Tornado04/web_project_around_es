
// Clase Card

import type { CardData } from "../types/types.js";
import { card } from "../utils/selectors.js";

type handleCardClick = (cardData: CardData)=>{};

export class Card{
    private name: string;
    private link: string;
    private selector: string;
    private element!: HTMLElement;
    private handleCardClick: handleCardClick;

    constructor({name, link}: CardData, selector: string, handleCardClick: handleCardClick){
        this.name = name;
        this.link = link;
        this.selector = selector;
        this.handleCardClick = handleCardClick;
    }

    private getTemplate():HTMLElement{
        const cardTemplate = document.querySelector(this.selector) as HTMLTemplateElement;
        const cardElement = cardTemplate.content.querySelector(".card")!.cloneNode(true) as HTMLElement;
        return cardElement;
    }

    public generateCard(): HTMLElement{
        this.element = this.getTemplate();
        this.setEventListeners();

        const cardImageElement = this.element.querySelector(card.selectors.image) as HTMLImageElement;
        const cardTitleElement = this.element.querySelector(card.selectors.title) as HTMLElement;
        cardImageElement.src = this.link;
        cardImageElement.alt = this.name;
        cardTitleElement.textContent = this.name;

        return this.element;
    }

    private setEventListeners(): void{
        const cardLikeBtn = this.element.querySelector(card.selectors.likeBtn) as HTMLButtonElement;
        const cardDeleteBtn = this.element.querySelector(card.selectors.deleteBtn) as HTMLButtonElement;
        const cardImageElement = this.element.querySelector(card.selectors.image) as HTMLImageElement;

        cardLikeBtn.addEventListener("click", () => {
            this.handleLikeClick(cardLikeBtn);
        });

        cardDeleteBtn.addEventListener("click", () => {
            this.handleRemoveCard();
        });

        cardImageElement.addEventListener("click", () => {
            this.handleCardClick({name : this.name,link : this.link})
        });
    }

    private handleLikeClick = (likeBtn: HTMLButtonElement):void =>{
        likeBtn.classList.toggle(card.classes.liked);
    }
    private handleRemoveCard = ():void => {
        this.element.remove();
    }

}