// Clase Card
import { card } from "../utils/selectors.js";
export class Card {
    name;
    link;
    selector;
    element;
    handleCardClick;
    constructor({ name, link }, selector, handleCardClick) {
        this.name = name;
        this.link = link;
        this.selector = selector;
        this.handleCardClick = handleCardClick;
    }
    getTemplate() {
        const cardTemplate = document.querySelector(this.selector);
        const cardElement = cardTemplate.content.querySelector(".card").cloneNode(true);
        return cardElement;
    }
    generateCard() {
        this.element = this.getTemplate();
        this.setEventListeners();
        const cardImageElement = this.element.querySelector(card.selectors.image);
        const cardTitleElement = this.element.querySelector(card.selectors.title);
        cardImageElement.src = this.link;
        cardImageElement.alt = this.name;
        cardTitleElement.textContent = this.name;
        return this.element;
    }
    setEventListeners() {
        const cardLikeBtn = this.element.querySelector(card.selectors.likeBtn);
        const cardDeleteBtn = this.element.querySelector(card.selectors.deleteBtn);
        const cardImageElement = this.element.querySelector(card.selectors.image);
        cardLikeBtn.addEventListener("click", () => {
            this.handleLikeClick(cardLikeBtn);
        });
        cardDeleteBtn.addEventListener("click", () => {
            this.handleRemoveCard();
        });
        cardImageElement.addEventListener("click", () => {
            this.handleCardClick({ name: this.name, link: this.link });
        });
    }
    handleLikeClick = (likeBtn) => {
        likeBtn.classList.toggle(card.classes.liked);
    };
    handleRemoveCard = () => {
        this.element.remove();
    };
}
