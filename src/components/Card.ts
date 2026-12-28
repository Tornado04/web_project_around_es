
// Clase Card

import type { CardData } from "../types/types.js";
import { card } from "../utils/selectors.js";

type handleCardClick = (cardData: CardData) => void;
type handleLikeClick = (cardData: CardData) => Promise<CardData>;
type handleDeleteClick = (
    cardData: CardData,
    removeCard: () => void,
) => void;

export class Card{
    private cardData: CardData;
    private selector: string;
    private element!: HTMLElement;
    private handleCardClick: handleCardClick;
    private handleLikeClick: handleLikeClick;
    private handleDeleteClick: handleDeleteClick;

    constructor(
        cardData: CardData,
        selector: string,
        handleCardClick: handleCardClick,
        handleLikeClick: handleLikeClick,
        handleDeleteClick: handleDeleteClick,
    ){
        this.cardData = cardData;
        this.selector = selector;
        this.handleCardClick = handleCardClick;
        this.handleLikeClick = handleLikeClick;
        this.handleDeleteClick = handleDeleteClick;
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
        cardImageElement.src = this.cardData.link;
        cardImageElement.alt = this.cardData.name;
        cardTitleElement.textContent = this.cardData.name;

        return this.element;
    }

    private setEventListeners():void {
        const cardLikeBtn = this.element.querySelector(card.selectors.likeBtn) as HTMLButtonElement;
        const cardDeleteBtn = this.element.querySelector(card.selectors.deleteBtn) as HTMLButtonElement;
        const cardImageElement = this.element.querySelector(card.selectors.image) as HTMLImageElement;

        cardLikeBtn.classList.toggle(card.classes.liked, this.cardData.isLiked);

        cardLikeBtn.addEventListener("click", async () => {
            cardLikeBtn.disabled = true;

            try {
                this.cardData = await this.handleLikeClick(this.cardData);
                cardLikeBtn.classList.toggle(card.classes.liked, this.cardData.isLiked);
            } catch (error) {
                console.error("No se pudo actualizar el me gusta:", error);
            } finally {
                cardLikeBtn.disabled = false;
            }
        });

        cardDeleteBtn.addEventListener("click", () => {
            this.handleDeleteClick(
                this.cardData,
                () => this.element.remove(),
            );
        });

        cardImageElement.addEventListener("click", () => {
            this.handleCardClick(this.cardData);
        });
    }
}