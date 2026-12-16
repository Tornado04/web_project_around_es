// Selectores
export const defaultFormConfig = {
    inputSelector: ".popup__input",
    submitButtonSelector: ".popup__button",
    inactiveButtonClass: "popup__button_disabled",
    inputErrorClass: "popup__input_type_error",
    errorClass: "popup__error_visible"
};
export const app = {
    selectors: {
        editBtn: ".profile__edit-button",
        addBtn: ".profile__add-button",
    },
    classes: {}
};
export const card = {
    selectors: {
        card: ".card",
        cardsListContainer: ".cards__list",
        cardListTemplate: "#card-list-templeate",
        image: ".card__image",
        title: ".card__title",
        likeBtn: ".card__like-button",
        deleteBtn: ".card__delete-button",
    },
    classes: {
        liked: "card__like-button_is-active"
    }
};
export const popup = {
    selectors: {
        form: ".popup__form",
        inputs: ".popup__input",
        closeBtn: ".popup__close",
        imagePopup: "#image-popup",
        image: ".popup__image",
        imageCaption: ".popup__caption",
        profilePopup: "#edit-popup",
        profileTitle: ".profile__title",
        profileDescription: ".profile__description",
        profileInputName: ".popup__input_type_name",
        profileInputDesc: ".popup__input_type_description",
        newCardPopup: "#new-card-popup",
        saveBtn: ".popup__button",
        newCardForm: "#new-card-form",
        newCardInputUrl: ".popup__input_type_url",
        newCardInputName: ".popup__input_type_card-name"
    },
    classes: {
        opened: "popup_is-opened"
    }
};
