import { Full_Day_of_Week, Month_Year } from "../date";

export type Index_Dictionary = "Data to Create Coordinates" | "Ordinal Domain" | "Skip Key" | `${"X" | "Y"} Axis`;

export type Graph_Values = string[] | number[] | Month_Year[];

export type Ordinal_Domain = [number, number] | ["Sold", "Bought"] | Full_Day_of_Week;