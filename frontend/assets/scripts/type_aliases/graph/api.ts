import { Full_Day_of_Week, Month_Year } from "../date";
import { Volume_X_Axis, Transactions_X_Axis, Heatmap_X_Axis } from "./bar";
import { Scatter_X_Axis } from "./scatter";

export type Index_Dictionary = "Data to Create Coordinates" | "Ordinal Domain" | "Skip Key" | `${"X" | "Y"} Axis`;

export type Graph_Values = string[] | number[] | Month_Year[];

export type Ordinal_Domain = [number, number] | ["Sold", "Bought"] | Full_Day_of_Week;

export type Rest_API<X extends Possbile_X_Axis, Y, Coordinates, Ordinal, Skipping> = 
{
    "X Axis": X;
    "Y Axis": Y;
    "Data to Create Coordinates": Coordinates;
    "Ordinal Domain": Ordinal;
    "Skip Key": Skipping;
};

export type X_Axis_Data<Key extends string, Value> = Record<Key, Value[]>;

type Possbile_X_Axis = Scatter_X_Axis | Volume_X_Axis | Transactions_X_Axis | Heatmap_X_Axis;