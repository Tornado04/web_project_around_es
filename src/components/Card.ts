import type { CardData } from "../types/types.js";
type handleCardClick = ()=>{};

export class Card{
    private name: string;
    private link: string;
    private handleCardClick: handleCardClick;

    constructor({name, link}: CardData, selector: string, handleCardClick: handleCardClick){
        this.name = name;
        this.link = link;
        this.handleCardClick = handleCardClick;
    }
}