import { Override_Picked_CSS } from "./grid";

export type Overflow_Values = "visible" | "hidden" | "scroll" | "auto";

type Visible_Overflow = Extract<Overflow_Values, "visible">;

export type Override_Root_CSS_Overflow_to_Visible = Override_Picked_CSS<"overflow", Visible_Overflow>