
// Implementación index.ts

import { card, popup,defaultFormConfig } from "./utils/selectors.js";
import { Section } from "./components/Section.js";
import { initialCards, profileTitle, profileDesc, profileEditBtn, newCardAddBtn} from "./utils/constants.js";
import { Card } from "./components/Card.js";
import type { CardData } from "./types/types.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { FormValidator } from "./components/FormValidator.js";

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

const validationFormProfile = new FormValidator(defaultFormConfig, profileModal['element'] as HTMLFormElement);
validationFormProfile.enableValidation();

profileEditBtn.addEventListener("click", () => {
  validationFormProfile.resetValidationForm();
  profileModal.open();
  // const currentName = profileTitle.textContent || "";
  // const currentDescription = profileDesc.textContent || "";
  // profileModal.open();
  // const nameInput = document.querySelector<HTMLInputElement>(popup.selectors.profileInputName);
  // const descriptionInput = document.querySelector<HTMLInputElement>(popup.selectors.profileInputDesc);
  // if (nameInput) nameInput.value = currentName;
  // if (descriptionInput) descriptionInput.value = currentDescription;
});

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

const validationFormNewCard = new FormValidator(defaultFormConfig, newCardModal['element'] as HTMLFormElement);
validationFormNewCard.enableValidation();

newCardAddBtn.addEventListener("click", () => {
  validationFormNewCard.resetValidationForm();
  newCardModal.open();
}); 

