// Selectores
export const app = {
    selectors: {
        cardsListContainer: ".cards__list",
        cardListTemplate: "#card-list-templeate"
    },
    classes: {}
};
export const profile = {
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
export const newCard = {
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
export const card = {
    selectors: {
        image: ".card__image",
        title: ".card__title",
        likeBtn: ".card__like-button",
        deleteBtn: ".card__delete-button",
    },
    classes: {
        liked: "card__like-button_is-active"
    }
};
// export const viewModal = {
//   selectors : {
//     modal : "#image-popup",
//     image : ".popup__image",
//     caption : ".popup__caption",
//     closeBtn : ".popup__close",
//   },
//   classes : {}
// }
export const popup = {
    selectors: {
        modal: "#image-popup",
        image: ".popup__image",
        caption: ".popup__caption",
        closeBtn: ".popup__close",
    },
    classes: {
        opened: "popup_is-opened"
    }
};
