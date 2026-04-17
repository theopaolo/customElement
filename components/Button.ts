import { html, css } from "lit";
import { customElement, query, property } from "lit/decorators.js";
import { BaseElement } from "./BaseElement";

@customElement("ce-button")
export class CeButton extends BaseElement {
  static styles = [
    ...BaseElement.styles,
    css`
      button {
        gap: var(--spacing-1);
      }
    `,
  ];
  @property() type: string = "button";
  @property() variant: string = "";
  @property() size: string = "";
  @property({ attribute: "ce-class" }) ceClass: string = "";

  @query("button") button!: HTMLButtonElement;

  get _classes(): string {
    return [this.variant, this.size, this.ceClass].filter(Boolean).join(" ");
  }

  render() {
    return html`
      <button type=${this.type} class=${this._classes}>
        <slot></slot>
      </button>
    `;
  }
}
