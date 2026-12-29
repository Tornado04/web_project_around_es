// Clase Card
import { card } from "../utils/selectors.js";
export class Card {
    cardData;
    selector;
    element;
    handleCardClick;
    handleLikeClick;
    handleDeleteClick;
    constructor(cardData, selector, handleCardClick, handleLikeClick, handleDeleteClick) {
        this.cardData = cardData;
        this.selector = selector;
        this.handleCardClick = handleCardClick;
        this.handleLikeClick = handleLikeClick;
        this.handleDeleteClick = handleDeleteClick;
    }
    getTemplate() {
        const cardTemplate = document.querySelector(this.selector);
        const cardElement = cardTemplate.content.querySelector(card.selectors.card).cloneNode(true);
        return cardElement;
    }
    generateCard() {
        this.element = this.getTemplate();
        this.setEventListeners();
        const cardImageElement = this.element.querySelector(card.selectors.image);
        const cardTitleElement = this.element.querySelector(card.selectors.title);
        cardImageElement.src = this.cardData.link;
        cardImageElement.alt = this.cardData.name;
        cardTitleElement.textContent = this.cardData.name;
        return this.element;
    }
    setEventListeners() {
        const cardLikeBtn = this.element.querySelector(card.selectors.likeBtn);
        const cardDeleteBtn = this.element.querySelector(card.selectors.deleteBtn);
        const cardImageElement = this.element.querySelector(card.selectors.image);
        cardLikeBtn.classList.toggle(card.classes.liked, this.cardData.isLiked);
        cardLikeBtn.addEventListener("click", async () => {
            cardLikeBtn.disabled = true;
            try {
                this.cardData = await this.handleLikeClick(this.cardData);
                cardLikeBtn.classList.toggle(card.classes.liked, this.cardData.isLiked);
            }
            catch (error) {
                console.error("No se pudo actualizar el me gusta:", error);
            }
            finally {
                cardLikeBtn.disabled = false;
            }
        });
        cardDeleteBtn.addEventListener("click", () => {
            this.handleDeleteClick(this.cardData, () => this.element.remove());
        });
        cardImageElement.addEventListener("click", () => {
            this.handleCardClick(this.cardData);
        });
    }
}
