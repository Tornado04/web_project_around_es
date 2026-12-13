// Constantes
export const defaultFormConfig = {
    inputSelector: ".popup__input",
    submitButtonSelector: ".popup__button",
    inactiveButtonClass: "popup__button_disabled",
    inputErrorClass: "popup__input_type_error",
    errorClass: "popup__error_visible"
};
export const generalSelectors = {
    cardsListContainer: ".cards__list",
    cardListTemplate: "#card-list-templeate"
};
export const profileSelectors = {
    profileEditBtn: ".profile__edit-button",
    profileModal: "#edit-popup",
    profileTitle: ".profile__title",
    profileDescription: ".profile__description",
    profileCloseBtn: ".popup__close",
    profileInputName: ".popup__input_type_name",
    profileInputDesc: ".popup__input_type_description"
};
export const newCardSelectors = {
    newCardAddBtn: ".profile__add-button",
    newCardModal: "#new-card-popup",
    newCardCloseBtn: ".popup__close",
    newCardSaveBtn: ".popup__button",
    newCardForm: "#new-card-form",
    newCardUrlInput: ".popup__input_type_url",
    newCardNameInput: ".popup__input_type_card-name"
};
export const viewModalSelectors = {
    viewModal: "#image-popup",
    viewModalImage: ".popup__image",
    viewModalCaption: ".popup__caption",
    viewModalCloseBtn: ".popup__close",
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
