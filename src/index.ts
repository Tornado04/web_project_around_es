
// Implementación index.ts

// Importación de tipos y clases
import { Card } from "./components/Card.js";
import { Api } from "./components/Api.js";
import { Section } from "./components/Section.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { PopupWithConfirmation } from "./components/PopupWithConfirmation.js";
import { FormValidator } from "./components/FormValidator.js";
import { UserInfo } from "./components/UserInfo.js";

import type { CardData, UserFormData } from "./types/types.js";

import { 
  card, 
  popup,
  defaultFormConfig } from "./utils/selectors.js";

import { 
  profileEditBtn, 
  profileAvatar,
  profileAvatarEditBtn,
  newCardAddBtn, 
  profileModalInputName, 
  profileModalInputDesc} from "./utils/constants.js";

const api = new Api({
  baseUrl: "https://around-api.es.tripleten-services.com/v1/",
  token: "34986ca0-4931-4d7f-93b3-a8847227c2af",
});

// Instanciación de clases y configuración de eventos
const imagePopup = new PopupWithImage(popup.selectors.imagePopup);
imagePopup.setEventListeners();

const deletePopup = new PopupWithConfirmation(popup.selectors.deleteCardPopup);
deletePopup.setEventListeners();

const userInfo = new UserInfo(
  {title: popup.selectors.profileTitle, description: popup.selectors.profileDescription}
);

const getNewCard = (cardData: CardData): HTMLElement => {
  const cardElement = new Card(
    cardData,
    card.selectors.cardListTemplate,
    (cardData) => {imagePopup.open(cardData)},
    (cardData) => cardData.isLiked
      ? api.removeLike(cardData._id)
      : api.addLike(cardData._id),
    (cardData, removeCard) => {
      deletePopup.open(async () => {
        await api.deleteCard(cardData._id);
        removeCard();
      });
    }
  );
  return cardElement.generateCard();
};

const cardSection = new Section<CardData>(
  {items: [], renderer: (cardData) => {
    cardSection.addItem(getNewCard(cardData))
    }
  },
  card.selectors.cardsListContainer
);

const loadInitialData = async (): Promise<void> => {
  try {
    const [userData, cards] = await Promise.all([
      api.getUserInfo(),
      api.getInitialCards(),
    ]);

    userInfo.setUserInfo({
      title: userData.name,
      description: userData.about,
    });
    profileAvatar.src = userData.avatar;
    cardSection.renderItems(cards);
  } catch (error) {
    console.error("No se pudo cargar el perfil y las tarjetas:", error);
  }
};

void loadInitialData();

const profileModal = new PopupWithForm(
  popup.selectors.profilePopup, 
  async (formValues) => {
    profileModal.setSubmitButtonLoading(true);
    try {
      const updatedUser = await api.editUserInfo({
        name: formValues.name!,
        about: formValues.description!,
      });

      userInfo.setUserInfo({
        title: updatedUser.name,
        description: updatedUser.about,
      });
      profileModal.close();
    } catch (error) {
      console.error("No se pudo actualizar el perfil:", error);
    } finally {
      profileModal.setSubmitButtonLoading(false);
    }
});
profileModal.setEventListeners();

const avatarModal = new PopupWithForm(
  popup.selectors.avatarPopup,
  async (formValues) => {
    avatarModal.setSubmitButtonLoading(true);
    try {
      const updatedUser = await api.updateAvatar({
        avatar: formValues.avatar!,
      });

      profileAvatar.src = updatedUser.avatar;
      avatarModal.close();
    } catch (error) {
      console.error("No se pudo actualizar la foto de perfil:", error);
    } finally {
      avatarModal.setSubmitButtonLoading(false);
    }
  },
);
avatarModal.setEventListeners();

const newCardModal = new PopupWithForm(
  popup.selectors.newCardPopup, 
  async (formValues) => {
    newCardModal.setSubmitButtonLoading(true);
    try {
      const newCard = await api.addCard({
        name: formValues["place-name"]!,
        link: formValues.link!,
      });

      cardSection.addItem(getNewCard(newCard));
      newCardModal.close();
    } catch (error) {
      console.error("No se pudo crear la tarjeta:", error);
    } finally {
      newCardModal.setSubmitButtonLoading(false);
    }
});
newCardModal.setEventListeners();

const validationFormProfile = new FormValidator(defaultFormConfig, profileModal['form']);
validationFormProfile.enableValidation();

const validationFormAvatar = new FormValidator(defaultFormConfig, avatarModal['form']);
validationFormAvatar.enableValidation();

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

profileAvatarEditBtn.addEventListener("click", () => {
  validationFormAvatar.resetValidationForm();
  avatarModal.open();
});

