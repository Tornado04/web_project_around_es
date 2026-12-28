import { popup } from "../utils/selectors.js";
import { Popup } from "./Popup.js";

type ConfirmationAction = () => Promise<void>;

export class PopupWithConfirmation extends Popup {
  private confirmButton: HTMLButtonElement;
  private confirmAction: ConfirmationAction | null = null;

  constructor(selector: string) {
    super(selector);
    this.confirmButton = this.popup.querySelector(
      popup.selectors.saveBtn,
    ) as HTMLButtonElement;
  }

  public open(confirmAction?: ConfirmationAction): void {
    if (confirmAction) {
      this.confirmAction = confirmAction;
    }

    super.open();
  }

  public close(): void {
    super.close();
    this.confirmAction = null;
  }

  public setEventListeners(): void {
    this.confirmButton.addEventListener("click", this.handleConfirm);
    super.setEventListeners();
  }

  private handleConfirm = async (): Promise<void> => {
    const confirmAction = this.confirmAction;
    if (!confirmAction) {
      return;
    }

    this.confirmButton.disabled = true;

    try {
      await confirmAction();
      this.close();
    } catch (error) {
      console.error("No se pudo completar la eliminación:", error);
    } finally {
      this.confirmButton.disabled = false;
    }
  };
}
