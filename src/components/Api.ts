import type {
  AvatarFormData,
  CardData,
  CardRequestData,
  UserData,
  UserProfileFormData,
} from "../types/types.js";

interface ApiConfig {
  baseUrl: string;
  token: string;
}

export class Api {
  private baseUrl: string;
  private token: string;

  constructor({ baseUrl, token }: ApiConfig) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
    this.token = token;
  }

  private async request<T>(
    path: string,
    options: RequestInit = {},
  ): Promise<T> {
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
      throw new Error(
        `API request failed: ${response.status} ${response.statusText}`,
      );
    }

    return response.json() as Promise<T>;
  }

  public getUserInfo(): Promise<UserData> {
    return this.request("users/me");
  }

  public getInitialCards(): Promise<CardData[]> {
    return this.request("cards/");
  }

  public editUserInfo(data: UserProfileFormData): Promise<UserData> {
    return this.request("users/me", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  public addCard(data: CardRequestData): Promise<CardData> {
    return this.request("cards/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public deleteCard(cardId: string): Promise<CardData> {
    return this.request(`cards/${encodeURIComponent(cardId)}`, {
      method: "DELETE",
    });
  }

  public addLike(cardId: string): Promise<CardData> {
    return this.request(`cards/${encodeURIComponent(cardId)}/likes`, {
      method: "PUT",
    });
  }

  public removeLike(cardId: string): Promise<CardData> {
    return this.request(`cards/${encodeURIComponent(cardId)}/likes`, {
      method: "DELETE",
    });
  }

  public updateAvatar(data: AvatarFormData): Promise<UserData> {
    return this.request("users/me/avatar", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }
}
