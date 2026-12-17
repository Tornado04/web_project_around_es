
// Implementación index.ts

import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { FormValidator } from "./components/FormValidator.js";
import { UserInfo } from "./components/UserInfo.js";

import type { CardData } from "./types/types.js";

import { 
  card, 
  popup,
  defaultFormConfig } from "./utils/selectors.js";

import { 
  initialCards,
  profileEditBtn, 
  newCardAddBtn, 
  profileModalInputName, 
  profileModalInputDesc} from "./utils/constants.js";


const getNewCard = (cardData: CardData): HTMLElement => {
  const cardElement = new Card(
    cardData, card.selectors.cardListTemplate, (cardData) => {imagePopup.open(cardData)});
  return cardElement.generateCard();
};

const cardSection = new Section<CardData>(
  {items: initialCards,renderer: (cardData) => {cardSection.addItem(getNewCard(cardData))}},
  card.selectors.cardsListContainer
);
cardSection.renderItems();

const imagePopup = new PopupWithImage(popup.selectors.imagePopup);
imagePopup.setEventListeners();

const userInfo = new UserInfo({title: popup.selectors.profileTitle, description: popup.selectors.profileDescription});

const profileModal = new PopupWithForm(
  popup.selectors.profilePopup, 
  (formValues) => {
    userInfo.setUserInfo({title: formValues.name!, description: formValues.description!});
    profileModal.close();
});
profileModal.setEventListeners();

const newCardModal = new PopupWithForm(
  popup.selectors.newCardPopup, 
  (formValues) => {
    const cardData: CardData = {
      name: formValues?.['place-name']!,  
      link: formValues.link!
    };
    cardSection.addItem(getNewCard(cardData));
    newCardModal.close();
});
newCardModal.setEventListeners();

const validationFormProfile = new FormValidator(defaultFormConfig, profileModal['form']);
validationFormProfile.enableValidation();

const validationFormNewCard = new FormValidator(defaultFormConfig, newCardModal['form']);
validationFormNewCard.enableValidation();

profileEditBtn.addEventListener("click", () => {
  const userData = userInfo.getUserInfo();
  profileModalInputName.value = userData.title;
  profileModalInputDesc.value = userData.description;
  validationFormProfile.resetValidationForm();
  profileModal.open();
});

newCardAddBtn.addEventListener("click", () => {
  validationFormNewCard.resetValidationForm();
  newCardModal.open();
}); 

