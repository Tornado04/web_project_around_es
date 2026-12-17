
// Implementación index.ts

import { card, popup,defaultFormConfig } from "./utils/selectors.js";
import { Section } from "./components/Section.js";
import { initialCards, profileTitle, profileDesc, profileEditBtn, newCardAddBtn} from "./utils/constants.js";
import { Card } from "./components/Card.js";
import type { CardData } from "./types/types.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { FormValidator } from "./components/FormValidator.js";

const getCard = (cardData: CardData): HTMLElement => {
  const cardElement = new Card(
    cardData, card.selectors.cardListTemplate, (cardData) => {imagePopup.open(cardData)});
  return cardElement.generateCard();
};

const cardSection = new Section<CardData>(
  {items: initialCards,renderer: (cardData) => {cardSection.addItem(getCard(cardData))}},
  card.selectors.cardsListContainer
);
cardSection.renderItems();

const imagePopup = new PopupWithImage(popup.selectors.imagePopup);
imagePopup.setEventListeners();

const profileModal = new PopupWithForm(
  popup.selectors.profilePopup, 
  (formValues) => {
    profileTitle.textContent = formValues.name!;
    profileDesc.textContent = formValues.description!;
    profileModal.close();
});
profileModal.setEventListeners();

const newCardModal = new PopupWithForm(
  popup.selectors.newCardPopup, 
  (formValues) => {
    const cardData: CardData = {
      name: formValues.name!,  
      link: formValues.link!
    };
    cardSection.addItem(getCard(cardData));
    newCardModal.close();
});
newCardModal.setEventListeners();

const validationFormProfile = new FormValidator(defaultFormConfig, profileModal['element'] as HTMLFormElement);
validationFormProfile.enableValidation();

const validationFormNewCard = new FormValidator(defaultFormConfig, newCardModal['element'] as HTMLFormElement);
validationFormNewCard.enableValidation();

profileEditBtn.addEventListener("click", () => {
  const currentName = profileTitle.textContent;
  const currentDescription = profileDesc.textContent;  
  const nameInput = profileModal['element'].querySelector(popup.selectors.profileInputName) as HTMLInputElement;
  const descriptionInput = profileModal['element'].querySelector(popup.selectors.profileInputDesc) as HTMLInputElement;
  nameInput.value = currentName;
  descriptionInput.value = currentDescription;
  validationFormProfile.resetValidationForm();
  profileModal.open();
});

newCardAddBtn.addEventListener("click", () => {
  validationFormNewCard.resetValidationForm();
  newCardModal.open();
}); 

