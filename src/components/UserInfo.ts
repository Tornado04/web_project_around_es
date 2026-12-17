
// Class UserInfo

import type {UserData} from "../types/types.js";

export class UserInfo {
    private title: HTMLElement;
    private description: HTMLElement;

    constructor({title, description}: UserData){
        this.title = document.querySelector(title) as HTMLElement;
        this.description = document.querySelector(description) as HTMLElement;
    }

    public getUserInfo(): UserData {
        return {
            title: this.title.textContent,
            description: this.description.textContent
        }
    }

    public setUserInfo({title, description}: UserData): void {
        this.title.textContent = title;
        this.description.textContent = description;
    }
}