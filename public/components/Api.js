export class Api {
    baseUrl;
    token;
    constructor({ baseUrl, token }) {
        this.baseUrl = baseUrl.replace(/\/+$/, "");
        this.token = token;
    }
    async request(path, options = {}) {
        const headers = new Headers(options.headers);
        headers.set("authorization", this.token);
        if (options.body !== undefined) {
            headers.set("Content-Type", "application/json");
        }
        const response = await fetch(`${this.baseUrl}/${path}`, {
            ...options,
            headers,
        });
        if (!response.ok) {
            throw new Error(`API request failed: ${response.status} ${response.statusText}`);
        }
        return response.json();
    }
    getUserInfo() {
        return this.request("users/me");
    }
    getInitialCards() {
        return this.request("cards/");
    }
    editUserInfo(data) {
        return this.request("users/me", {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    }
    addCard(data) {
        return this.request("cards/", {
            method: "POST",
            body: JSON.stringify(data),
        });
    }
    deleteCard(cardId) {
        return this.request(`cards/${encodeURIComponent(cardId)}`, {
            method: "DELETE",
        });
    }
    addLike(cardId) {
        return this.request(`cards/${encodeURIComponent(cardId)}/likes`, {
            method: "PUT",
        });
    }
    removeLike(cardId) {
        return this.request(`cards/${encodeURIComponent(cardId)}/likes`, {
            method: "DELETE",
        });
    }
    updateAvatar(data) {
        return this.request("users/me/avatar", {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    }
}
