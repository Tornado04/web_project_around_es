// Class UserInfo
export class UserInfo {
    title;
    description;
    constructor({ title, description }) {
        this.title = document.querySelector(title);
        this.description = document.querySelector(description);
    }
    getUserInfo() {
        return {
            title: this.title.textContent,
            description: this.description.textContent
        };
    }
    setUserInfo({ title, description }) {
        this.title.textContent = title;
        this.description.textContent = description;
    }
}
