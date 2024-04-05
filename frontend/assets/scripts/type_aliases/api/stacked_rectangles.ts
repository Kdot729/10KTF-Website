import { Day_of_Week_ETH, Month_Year, Month_Year_Dictionary, Numbered_Day_of_Week } from "../date";
import { Getting_Key_of_Type_Alias, Index_Sigature_Stacked_Rectangle } from "../generic";
import { Axis_Dictionary, Map_to_Array, X_Key } from "./api";

//#region No Index Signature
type No_Index_Signature_Monthly_Volume =
{
    "Total Month Sum": number;
}   & Day_of_Week_ETH & Month_Year_Dictionary; 

type No_Index_Signature_Transactions = 
{
    "Address": string;
    "Sold": number;
    "Bought": number;
    "Total Transactions": number;
};

type No_Index_Signature_Heatmap = Numbered_Day_of_Week & Month_Year_Dictionary;
// #endregion

//#region Key of No Index Signature
type Monthly_Volume_Keys = keyof No_Index_Signature_Monthly_Volume;
export type Transaction_Keys = keyof No_Index_Signature_Transactions;
type Heatmap_Keys = keyof No_Index_Signature_Heatmap;
//#endregion

//#region Index Signature
export type Index_Signature_Monthly_Volume = Index_Sigature_Stacked_Rectangle<No_Index_Signature_Monthly_Volume>;

type Index_Signature_Transactions = Index_Sigature_Stacked_Rectangle<No_Index_Signature_Transactions>;

type Index_Signature_Heatmap = Index_Sigature_Stacked_Rectangle<No_Index_Signature_Heatmap>;
//#endregion

//#region X Axis
type Volume_and_Heatmap_X_Axis = Axis_Dictionary<"Month Year", Month_Year>;

type Transaction_X_Axis = Axis_Dictionary<"Address", string>;

export type All_Stacked_Rectangles_X_Axis = Volume_and_Heatmap_X_Axis | Transaction_X_Axis;

export type Stacked_Rectangle_X_Keys = Extract<Transaction_Keys, "Address"> | Extract<Heatmap_Keys, "Month Year"> & Extract<Monthly_Volume_Keys, "Month Year">;
//#endregion

//#region Y Axis
export type Transaction_Y_Axis = Map_to_Array<Pick<Index_Signature_Transactions, "Total Transactions">>;

export type Heatmap_Y_Axis =  Axis_Dictionary<"Numbered Day of Week", Heatmap_Y_Axis_Values>;

//Note The tuple is 8 to 1 because we subtract 1. The y tick will render 7 to 1
export type Heatmap_Y_Axis_Values = [8, 7, 6, 5, 4, 3, 2, 1];
//#endregion

//#region Coordinates
export type Stacked_Rectangles_Coordinate_Keys = Transaction_Keys | Monthly_Volume_Keys | Heatmap_Keys;

export type Stacked_Rectangles_Coordinates_Data = Index_Signature_Monthly_Volume | Index_Signature_Transactions | Index_Signature_Heatmap;
//#endregion

export type Transaction_Ordinal_Domain = [Getting_Key_of_Type_Alias<No_Index_Signature_Transactions, "Sold">, Getting_Key_of_Type_Alias<No_Index_Signature_Transactions, "Bought">];

//#region Skip Keys
export type Skipping_Heatmap_and_Monthly_Volume_Keys = [Getting_Key_of_Type_Alias<Index_Signature_Heatmap, "Month Year"> & Getting_Key_of_Type_Alias<Index_Signature_Monthly_Volume, "Month Year">];

export const Skipped_Stacked_Rectangles_Key = ["Month Year", "Address", "Total Transactions"] as const;

export type Skipping_Transctions_Keys = [Getting_Key_of_Type_Alias<Index_Signature_Transactions, "Address">, Getting_Key_of_Type_Alias<Index_Signature_Transactions, "Total Transactions">];

export type Stacked_Rectangles_Skipped_Keys = Skipping_Heatmap_and_Monthly_Volume_Keys | Skipping_Transctions_Keys;
//#endregion

export type Rectangle_Tuple = [Key: Stacked_Rectangles_Coordinate_Keys, Value: number]