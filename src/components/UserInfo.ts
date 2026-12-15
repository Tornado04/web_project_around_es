
// Class UserInfo

import type {UserData} from "../types/types.js";

export class UserInfo {
    private name: HTMLElement;
    private title: HTMLElement;

    constructor({name, title}: UserData){
        this.name = document.querySelector(name) as HTMLElement;
        this.title = document.querySelector(title) as HTMLElement;
    }

    public getUserInfo(): UserData {
        return {
            name: this.name.textContent,
            title: this.title.textContent
        }
    }

    public setUserInfo({name, title}: UserData): void {
        this.name.textContent = name;
        this.title.textContent = title;
    }
}