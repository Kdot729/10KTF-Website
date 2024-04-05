import { Day_of_Week_ETH, Month_Year, Month_Year_Dictionary, Numbered_Day_of_Week } from "../date";
import { Getting_Key_of_Type_Alias, Getting_Value_of_Type_Alias } from "../generic";
import { Axis_Dictionary, Coordinates_Data, Map_to_Array, Skipped_Keys, X_Key } from "./api";
import { Index_Signature_Scatter, Skipping_Scatter_Keys } from "./nonstacked_rectangles";

type No_Index_Signature_Monthly_Volume =
{
    "Total Month Sum": number;
}   & Day_of_Week_ETH & Month_Year_Dictionary; 


export type Monthly_Volume_Keys = keyof No_Index_Signature_Monthly_Volume;

export type Index_Signature_Monthly_Volume = 
{
    readonly [key: string]: Getting_Value_of_Type_Alias<No_Index_Signature_Monthly_Volume>;
}   & No_Index_Signature_Monthly_Volume;

type No_Index_Signature_Transactions = 
{
    "Address": string;
    "Sold": number;
    "Bought": number;
    "Total Transactions": number;
};

export type Transaction_Keys = keyof No_Index_Signature_Transactions;

export type Index_Signature_Transactions = 
{
    readonly [key: string]: Getting_Value_of_Type_Alias<No_Index_Signature_Transactions>;

}   & No_Index_Signature_Transactions;

export type No_Index_Signature_Heatmap = Numbered_Day_of_Week & Month_Year_Dictionary;

export type Heatmap_Keys = keyof No_Index_Signature_Heatmap;

export type Index_Signature_Heatmap =   
{
    readonly [key: string]: Getting_Value_of_Type_Alias<No_Index_Signature_Heatmap>;
}   & No_Index_Signature_Heatmap;

export type Stacked_Rectangles_Coordinate_Keys = Transaction_Keys | Monthly_Volume_Keys | Heatmap_Keys;

export type Volume_and_Heatmap_X_Axis = Axis_Dictionary<"Month Year", Month_Year>;

export type Transaction_X_Axis = Axis_Dictionary<"Address", string>;

export type Transaction_Y_Axis = Map_to_Array<Pick<Index_Signature_Transactions, "Total Transactions">>;

export type Stacked_Rectangles_X_Keys = Exclude<X_Key, "Date">;

//Note The tuple is 8 to 1 because we subtract 1. The y tick will render 7 to 1
export type Heatmap_Y_Axis_Values = [8, 7, 6, 5, 4, 3, 2, 1];

export type Heatmap_Y_Axis =  Axis_Dictionary<"Numbered Day of Week", Heatmap_Y_Axis_Values>;

export type Transaction_Ordinal_Domain = [Getting_Key_of_Type_Alias<No_Index_Signature_Transactions, "Sold">, Getting_Key_of_Type_Alias<No_Index_Signature_Transactions, "Bought">];

export type Skipping_Heatmap_and_Monthly_Volume_Keys = [Getting_Key_of_Type_Alias<Index_Signature_Heatmap, "Month Year"> & Getting_Key_of_Type_Alias<Index_Signature_Monthly_Volume, "Month Year">];

export const Skipped_Stacked_Rectangles_Key = ["Month Year", "Address", "Total Transactions"] as const;

export type Skipping_Transctions_Keys = [Getting_Key_of_Type_Alias<Index_Signature_Transactions, "Address">, Getting_Key_of_Type_Alias<Index_Signature_Transactions, "Total Transactions">];

export type Stacked_Rectangles_Coordinates_Data = Exclude<Coordinates_Data, Index_Signature_Scatter>;

export type Stacked_Rectangles_Skipped_Keys = Exclude<Skipped_Keys, Skipping_Scatter_Keys>;

export type Rectangle_Tuple = [Key: Stacked_Rectangles_Coordinate_Keys, Value: number]