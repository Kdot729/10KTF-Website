import { CSSProperties } from "react";

export type Overflow_Values = "visible" | "hidden" | "scroll" | "auto";

export type Override_Root_Overflow_to_Visible1 = Pick<CSSProperties, "overflow">

type Overflow_of_Sidebar = Extract<Overflow_Values, "visible">

export interface Override_Root_CSS_Overflow_to_Visible extends Pick<CSSProperties, "overflow">
{
    "overflow": Overflow_of_Sidebar
}