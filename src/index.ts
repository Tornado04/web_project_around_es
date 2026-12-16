
// Implementación index.ts

import { card, popup } from "./utils/selectors.js";
import { Section } from "./components/Section.js";
import { initialCards, profileTitle, profileDesc } from "./utils/constants.js";
import { Card } from "./components/Card.js";
import type { CardData } from "./types/types.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";

const cardSection = new Section<CardData>(
  {
    items: initialCards,
    renderer: (cardData) => {
      const cardElement = new Card(cardData, card.selectors.cardListTemplate, (cardData) => {
        imagePopup.open(cardData);
      });
      cardSection.addItem(cardElement.generateCard()); 
    }
  },
  card.selectors.cardsListContainer
);
cardSection.renderItems();

const imagePopup = new PopupWithImage(popup.selectors.imagePopup);
imagePopup.setEventListeners();

const profileModal = new PopupWithForm(popup.selectors.profilePopup, (formValues) => {
  profileTitle.textContent = formValues.name || "";
  profileDesc.textContent = formValues.description || "";
  profileModal.close();
});
profileModal.setEventListeners();

const newCardModal = new PopupWithForm(popup.selectors.newCardPopup, (formValues) => {
  const newCardData: CardData = {
    name: formValues.name || "",  
    link: formValues.link || ""
  };
  cardSection.addItem(new Card(newCardData, card.selectors.cardListTemplate, (cardData) => {
    imagePopup.open(cardData);
  }).generateCard());
  newCardModal.close();
});
newCardModal.setEventListeners();


