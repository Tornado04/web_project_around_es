// Clase Card
import { card } from "../utils/selectors.js";
export class Card {
    name;
    link;
    selector;
    element;
    handleCardClick;
    constructor({ name, link }, selector, handleCardClick) {
        this.name = name || "Sin titulo";
        this.link = link || "./images/placeholder.jpg";
        this.selector = selector;
        this.handleCardClick = handleCardClick;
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
            cardLikeBtn.classList.toggle(card.classes.liked);
        });
        cardDeleteBtn.addEventListener("click", () => {
            this.element.remove();
        });
        cardImageElement.addEventListener("click", () => {
            this.handleCardClick({ name: this.name, link: this.link });
        });
    }
}
