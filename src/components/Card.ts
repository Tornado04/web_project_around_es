
// Clase Card

import type { CardData } from "../types/types.js";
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

    getTemplate():HTMLElement{
        const cardTemplate = document.querySelector(this.selector) as HTMLTemplateElement;
        const cardElement = cardTemplate.content.querySelector(".card")!.cloneNode(true) as HTMLElement;
        return cardElement;
    }

    
}