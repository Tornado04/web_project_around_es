
// Class UserInfo

import type {UserFormData} from "../types/types.js";

export class UserInfo {
    private title: HTMLElement;
    private description: HTMLElement;

    constructor({title, description}: UserFormData){
        this.title = document.querySelector(title) as HTMLElement;
        this.description = document.querySelector(description) as HTMLElement;
    }

    public getUserInfo(): UserFormData {
        return {
            title: this.title.textContent,
            description: this.description.textContent
        }
    }

    public setUserInfo({title, description}: UserFormData): void {
        this.title.textContent = title;
        this.description.textContent = description;
    }
}