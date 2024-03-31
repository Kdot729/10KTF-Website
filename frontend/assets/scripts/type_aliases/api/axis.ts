import { Month_Year } from "../date";
import { Index_Dictionary } from "./api";

export type X_Tick_Alias = Month_Year | string;

export type Axis_Dimension_Alias = Extract<Index_Dictionary, `${"X" | "Y"} Axis`>;