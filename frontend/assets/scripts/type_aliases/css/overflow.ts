import { CSSProperties } from "react";

export type Overflow_Values = "visible" | "hidden" | "scroll" | "auto";

type Visible_Overflow = Extract<Overflow_Values, "visible">;

export interface Override_Root_CSS_Overflow_to_Visible extends Pick<CSSProperties, "overflow">
{
    "overflow": Visible_Overflow
};