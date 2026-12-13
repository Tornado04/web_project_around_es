// Constantes
export const defaultFormConfig = {
    inputSelector: ".popup__input",
    submitButtonSelector: ".popup__button",
    inactiveButtonClass: "popup__button_disabled",
    inputErrorClass: "popup__input_type_error",
    errorClass: "popup__error_visible"
};
export const APP = {
    selectors: {
        cardsListContainer: ".cards__list",
        cardListTemplate: "#card-list-templeate"
    },
    classes: {}
};
export const PROFILE = {
    selectors: {
        modal: "#edit-popup",
        editBtn: ".profile__edit-button",
        title: ".profile__title",
        description: ".profile__description",
        closeBtn: ".popup__close",
        inputName: ".popup__input_type_name",
        inputDesc: ".popup__input_type_description"
    },
    classes: {}
};
export const NEW_CARD = {
    selectors: {
        addBtn: ".profile__add-button",
        modal: "#new-card-popup",
        closeBtn: ".popup__close",
        saveBtn: ".popup__button",
        form: "#new-card-form",
        inputUrl: ".popup__input_type_url",
        inputName: ".popup__input_type_card-name"
    },
    classes: {}
};
export const CARD = {
    selectors: {
        image: ".card__image",
        title: ".card__title",
        likeBtn: ".card__like-button",
        deleteBtn: ".card__delete-button",
    },
    classes: {
        likeBtn: "card__like-button_is-active"
    }
};
export const VIEW_MODAL = {
    selectors: {
        modal: "#image-popup",
        image: ".popup__image",
        caption: ".popup__caption",
        closeBtn: ".popup__close",
    },
    classes: {}
};
export const POPUP = {
    selectors: {},
    classes: {
        opened: "popup_is-opened"
    }
};
export const initialCards = [
    {
        name: "Valle de Yosemite",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
    },
    {
        name: "Lago Louise",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
    },
    {
        name: "Montañas Calvas",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
    },
    {
        name: "Latemar",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
    },
    {
        name: "Parque Nacional de la Vanoise",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
    },
    {
        name: "Lago di Braies",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
    },
];
