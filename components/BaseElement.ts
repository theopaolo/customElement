import { LitElement, unsafeCSS } from "lit";
import { pilotiStyles } from "../piloti/styles";

export class BaseElement extends LitElement {
  static styles = [unsafeCSS(pilotiStyles)];
}
