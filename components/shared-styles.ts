import { unsafeCSS, CSSResult } from "lit";
import pilotiStyles from "../piloti/index.css" with { type: "text" };

// One sheet, created once, shared across every component
export const sharedStyles: CSSResult = unsafeCSS(pilotiStyles);
