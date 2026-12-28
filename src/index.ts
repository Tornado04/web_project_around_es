
// Implementación index.ts

// Importación de tipos y clases
import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { FormValidator } from "./components/FormValidator.js";
import { UserInfo } from "./components/UserInfo.js";

import type { CardFormData, UserFormData } from "./types/types.js";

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

// Instanciación de clases y configuración de eventos
const imagePopup = new PopupWithImage(popup.selectors.imagePopup);
imagePopup.setEventListeners();

const userInfo = new UserInfo(
  {title: popup.selectors.profileTitle, description: popup.selectors.profileDescription}
);

const getNewCard = (cardData: CardFormData): HTMLElement => {
  const cardElement = new Card(
    cardData, card.selectors.cardListTemplate, (cardData) => {imagePopup.open(cardData)}
  );
  return cardElement.generateCard();
};

const cardSection = new Section<CardFormData>(
  {items: initialCards, renderer: (cardData) => {
    cardSection.addItem(getNewCard(cardData))
    }
  },
  card.selectors.cardsListContainer
);
cardSection.renderItems();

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
    const cardData: CardFormData = {
      name: formValues['place-name']!,  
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
  const userData: UserFormData = userInfo.getUserInfo();
  profileModalInputName.value = userData.title;
  profileModalInputDesc.value = userData.description;
  validationFormProfile.resetValidationForm();
  profileModal.open();
});

newCardAddBtn.addEventListener("click", () => {
  validationFormNewCard.resetValidationForm();
  newCardModal.open();
}); 

