import { Override_Picked_CSS } from "./grid";

export type Overflow_Literals = "visible" | "hidden" | "scroll" | "auto";

type Visible_Literal = Extract<Overflow_Literals, "visible">;

export type Visible_Overflow = Override_Picked_CSS<"overflow", Visible_Literal>