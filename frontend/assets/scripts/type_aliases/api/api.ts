import { Full_Day_of_Week, Month_Year } from "../date";
import { Heatmap_Dictionary, Heatmap_Skipped_Keys, Heatmap_Y_Axis, Monthly_Volume_Dictionary, Monthly_Volume_Skipped_Keys, Possible_Stacked_Bar_Dictionary_Keys, Transactions_Dictionary, Transactions_X_Axis, Transctions_Skipped_Keys, Volume_and_Heatmap_X_Axis } from "./bar";
import { Data_Format_of_Basic_Scatter, Scatter_Skip, Scatter_X_Axis } from "./scatter";

export type Index_Dictionary = "Data to Create Coordinates" | "Ordinal Domain" | "Skip Key" | `${"X" | "Y"} Axis`;

export type ETH = {"ETH": number};

export type ETH_Key = keyof Pick<ETH, "ETH">;

export type Graph_Values = string[] | number[] | Month_Year[];

export type Ordinal_Domain = [number, number] | ["Sold", "Bought"] | [Full_Day_of_Week];

type Map_to_Array<Type> =  {
                            [Property in keyof Type]: Type[Property][];
                        };

type ETH_Values = Map_to_Array<ETH>;

type Transaction_Y_Axis = Map_to_Array<Pick<Transactions_Dictionary, "Total Transactions">>

export type Rest_API<X extends Possbile_X_Axis, 
                    Y extends ETH_Values | Heatmap_Y_Axis | Transaction_Y_Axis, 
                    Coordinates extends Coordinates_Data, 
                    Ordinal extends Ordinal_Domain, 
                    Skipping extends Skipped_Keys> = 
{
    "X Axis": X;
    "Y Axis": Y;
    "Data to Create Coordinates": Coordinates;
    "Ordinal Domain": Ordinal;
    "Skip Key": Skipping;
};

type X_Key = "Address" | "Date" | "Month Year";

export type Stacked_Rectangles_X_Keys = Exclude<X_Key, "Date">;

type Y_Key = "Total Transactions" | ETH_Key | "Day of Week Name";

export type Axis_Data<Key extends X_Key | Y_Key, Value extends string | number | [8, 7, 6, 5, 4, 3, 2, 1]> = Record<Key, Value[]>;

type Possbile_X_Axis = Scatter_X_Axis | Volume_and_Heatmap_X_Axis | Transactions_X_Axis;

export type Coordinates_Data = Data_Format_of_Basic_Scatter | Monthly_Volume_Dictionary | Transactions_Dictionary | Heatmap_Dictionary;

type Skipped_Keys = Scatter_Skip | Heatmap_Skipped_Keys | Transctions_Skipped_Keys | Monthly_Volume_Skipped_Keys;

export type Exclude_Scatter_Skip = Exclude<Skipped_Keys, Scatter_Skip>;

export type Axis_Key_Alias = Extract<Possible_Stacked_Bar_Dictionary_Keys, "Month Year" | "Address" | "Total Transactions"> | "ETH" | "Day of Week Name";