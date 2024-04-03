import { Abbreviated_Day_of_Week_Alias, Day_of_Week_ETH, Month_Year } from "../date";
import { Axis_Data, Coordinates_Data, Map_to_Array, Skipped_Keys, X_Key } from "./api";
import { Data_Format_of_Basic_Scatter, Skipping_Scatter_Keys } from "./nonstacked_rectangles";

type No_Index_Signature_Monthly_Volume =
{
    "Month Year": Month_Year;
    "Total Month Sum": number;
}   & Day_of_Week_ETH; 

type Monthly_Volume_Keys = keyof No_Index_Signature_Monthly_Volume;

export type Index_Signature_Monthly_Volume = 
{
    readonly [key: string]: Month_Year | number;
}   & Monthly_Volume_Keys;

type No_Index_Signature_Transactions = 
{
    "Address": string;
    "Sold": number;
    "Bought": number;
    "Total Transactions": number;
};

type Transactions_Keys = keyof No_Index_Signature_Transactions;

export type Index_Signature_Transactions = 
{
    readonly [key: string]: string | number;

}   & No_Index_Signature_Transactions;

export type No_Index_Signature_Heatmap =   
{
    "Month Year": Month_Year;
}   & Numbered_Day_of_Week;

type Heatmap_Keys = keyof No_Index_Signature_Heatmap;

export type Index_Signature_Heatmap =   
{
    readonly [key: string]: Month_Year | number;
}   & No_Index_Signature_Heatmap;

export type Stacked_Rectangles_Coordinates_X_Keys = keyof Day_of_Week_ETH | "Month Year" | "Total Month Sum" | 
                                                    "Address" | "Sold" | "Bought" | "Total Transactions" |
                                                    "1" | "2" | "3" | "4" | "5" | "6" | "7"

type Numbered_Day_of_Week = {[Day in keyof Abbreviated_Day_of_Week_Alias]: number};

export type Volume_and_Heatmap_X_Axis = Axis_Data<"Month Year", Month_Year>;

export type Transactions_X_Axis = Axis_Data<"Address", string>;

export type Transaction_Y_Axis = Map_to_Array<Pick<Index_Signature_Transactions, "Total Transactions">>;

export type Stacked_Rectangles_X_Keys = Exclude<X_Key, "Date">;

//Note The tuple is 8 to 1 because we actually subtract 1. The y tick will render 7 to 1
export type Heatmap_Y_Axis =  Axis_Data<"Day of Week Name", [8, 7, 6, 5, 4, 3, 2, 1]>;

export type Skipping_Heatmap_Keys = [keyof Pick<Index_Signature_Heatmap, "Month Year">];

export const Skipped_Stacked_Rectangles_Key = ["Month Year", "Address"] as const;

export type Skipping_Transctions_Keys = [keyof Pick<Index_Signature_Transactions, "Address">, keyof Pick<Index_Signature_Transactions, "Total Transactions">];

export type Skipping_Monthly_Volume_Keys = [keyof Pick<Index_Signature_Monthly_Volume, "Month Year">];

export type Stacked_Rectangles_Coordinates_Data = Exclude<Coordinates_Data, Data_Format_of_Basic_Scatter>;

export type Stacked_Rectangles_Skipped_Keys = Exclude<Skipped_Keys, Skipping_Scatter_Keys>;

export type Rectangle_Tuple = [Key: Stacked_Rectangles_Coordinates_X_Keys, Value: number]