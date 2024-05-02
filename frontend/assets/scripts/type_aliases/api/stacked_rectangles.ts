import { Day_of_Week_ETH, Month_Year, Month_Year_Dictionary, Non_Abbreviated_Day_of_Week_Tuple, Numbered_Day_of_Week } from "../date";
import { Getting_Key_of_Type_Alias, Getting_Value_of_Type_Alias, Index_Signature_Rectangle, Index_Signature_REST_API, Map_Y_Tuple, Y_Tuple } from "../generic";
import { Axis_Dictionary, ETH_Dictionary, ETH_Tuple, Rest_API, Sequential_Scale, X_Scale_Band } from "./api";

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
//#endregion

//#region Literals
type Monthly_Volume_Literals = keyof No_Index_Signature_Monthly_Volume;
export type Transaction_Literals = keyof No_Index_Signature_Transactions;
type Heatmap_Literals = keyof No_Index_Signature_Heatmap;

type Address_Literal = Extract<Transaction_Literals, "Address">
//#endregion

//#region Index Signature
export type Index_Signature_Monthly_Volume = Index_Signature_Rectangle<No_Index_Signature_Monthly_Volume>;

type Index_Signature_Transactions = Index_Signature_Rectangle<No_Index_Signature_Transactions>;

type Index_Signature_Heatmap = Index_Signature_Rectangle<No_Index_Signature_Heatmap>;
//#endregion

//#region X Axis
type Volume_and_Heatmap_X_Literal = Extract<Heatmap_Literals, "Month Year"> & 
                                    Extract<Monthly_Volume_Literals, "Month Year">;

type Transaction_X_Literal = Extract<Transaction_Literals, Address_Literal>;

type Volume_and_Heatmap_X_Dictionary = Axis_Dictionary<Volume_and_Heatmap_X_Literal, Month_Year[]>;

type Transaction_X_Dictionary = Axis_Dictionary<Transaction_X_Literal, string[]>;

export type Stacked_Rectangle_X_Dictionary = (Volume_and_Heatmap_X_Dictionary | Transaction_X_Dictionary) & {[key: string]: X_Scale_Band[]};

export type Stacked_Rectangle_X_Array = Getting_Value_of_Type_Alias<Volume_and_Heatmap_X_Dictionary> | 
                                        Getting_Value_of_Type_Alias<Transaction_X_Dictionary>;

export type Stacked_Rectangle_X_Literals = Volume_and_Heatmap_X_Literal | Transaction_X_Literal;
//#endregion

//#region Y Axis
type Volume_Y_Literal = Getting_Key_of_Type_Alias<ETH_Dictionary, "ETH">;

type Transction_Y_Literal = Extract<Transaction_Literals, "Total Transactions">;

type Heatmap_Y_Literal = Getting_Key_of_Type_Alias<Heatmap_Y_Dictionary, "Numbered Day of Week">;

export type Stacked_Rectangle_Y_Literals = Volume_Y_Literal | Transction_Y_Literal | Heatmap_Y_Literal;

export type Transaction_Y_Dictionary = Map_Y_Tuple<Pick<Index_Signature_Transactions, "Total Transactions">>;

//Note The tuple is 8 to 1 because we subtract 1. The y tick will render 7 to 1
export const Heatmap_Y_Axis_Values = [8, 7, 6, 5, 4, 3, 2, 1] as const;

export type Typeof_Heatmap_Y_Axis = typeof Heatmap_Y_Axis_Values;

export type Heatmap_Y_Dictionary  = {"Numbered Day of Week": Typeof_Heatmap_Y_Axis}

type Stacked_Rectangle_Y_Dictionary = Transaction_Y_Dictionary | Heatmap_Y_Dictionary | ETH_Tuple;

export type Stacked_Rectangle_Y_Array = Getting_Value_of_Type_Alias<Transaction_Y_Dictionary> & 
                                        Getting_Value_of_Type_Alias<ETH_Tuple> | 
                                        Getting_Value_of_Type_Alias<Heatmap_Y_Dictionary> ;
//#endregion

//#region Axis
export type Stacked_Rectangle_XY_Dictionary = Stacked_Rectangle_X_Dictionary | Stacked_Rectangle_Y_Dictionary;

export type Stacked_Rectangle_XY_Array = Stacked_Rectangle_X_Array | Stacked_Rectangle_Y_Array;
//#endregion

//#region Coordinates
export type Stacked_Rectangles_Coordinate_Literals = Transaction_Literals | Monthly_Volume_Literals | Heatmap_Literals;

export type Stacked_Rectangles_Coordinates_Data = Index_Signature_Monthly_Volume | 
                                                    Index_Signature_Transactions | 
                                                    Index_Signature_Heatmap;
//#endregion

//#region Ordinal
export type Transaction_Ordinal_Domain = readonly [Getting_Key_of_Type_Alias<No_Index_Signature_Transactions, "Sold">, 
                                                    Getting_Key_of_Type_Alias<No_Index_Signature_Transactions, "Bought">];

export type Stacked_Rectangle_Ordinal_Domiain = Transaction_Ordinal_Domain | Non_Abbreviated_Day_of_Week_Tuple
//#endregion

//#region Skip Keys
export type Skipping_Heatmap_and_Monthly_Volume_Literals = [Getting_Key_of_Type_Alias<Index_Signature_Heatmap, "Month Year"> & 
                                                        Getting_Key_of_Type_Alias<Index_Signature_Monthly_Volume, "Month Year">];

export const Skipped_Stacked_Rectangles_Key = ["Month Year", "Address", "Total Transactions"] as const;

export type Skipping_Transctions_Keys = [Getting_Key_of_Type_Alias<Index_Signature_Transactions, Address_Literal>, 
                                        Getting_Key_of_Type_Alias<Index_Signature_Transactions, "Total Transactions">];

export type Stacked_Rectangles_Skipped_Keys = Skipping_Heatmap_and_Monthly_Volume_Literals | Skipping_Transctions_Keys;
//#endregion

//#region No Index Signature JSON
type No_Index_Signature_Monthly_Volume_JSON = Rest_API<Volume_and_Heatmap_X_Dictionary, 
                                                        ETH_Tuple, 
                                                        No_Index_Signature_Monthly_Volume, 
                                                        Non_Abbreviated_Day_of_Week_Tuple, 
                                                        Skipping_Heatmap_and_Monthly_Volume_Literals>;

type No_Index_Signature_Transaction_JSON = Rest_API<Transaction_X_Dictionary, 
                                                    Transaction_Y_Dictionary, 
                                                    No_Index_Signature_Transactions, 
                                                    Transaction_Ordinal_Domain, 
                                                    Skipping_Transctions_Keys>;

type No_Index_Signature_Heatmap_JSON = Rest_API<Volume_and_Heatmap_X_Dictionary, 
                                                Heatmap_Y_Dictionary, 
                                                No_Index_Signature_Heatmap, 
                                                Sequential_Scale, 
                                                Skipping_Heatmap_and_Monthly_Volume_Literals>;
//#endregion

export type Stacked_Rectangle_JSON_Literals = keyof No_Index_Signature_Monthly_Volume_JSON & 
                                            keyof No_Index_Signature_Transaction_JSON & 
                                            keyof No_Index_Signature_Heatmap_JSON;

//#region Index Signature JSON
type Index_Signature_Monthly_Volume_JSON = Index_Signature_REST_API<No_Index_Signature_Monthly_Volume_JSON>;

type Index_Signature_Transaction_JSON = Index_Signature_REST_API<No_Index_Signature_Transaction_JSON>;

type Index_Signature_Heatmap_JSON = Index_Signature_REST_API<No_Index_Signature_Heatmap_JSON>;

export type Index_Signature_Stacked_Rectangles_JSON = Index_Signature_Monthly_Volume_JSON | 
                                                        Index_Signature_Transaction_JSON | 
                                                        Index_Signature_Heatmap_JSON; 
//#endregion

export type Stacked_Rectangle_Axis_Values = Getting_Value_of_Type_Alias<Volume_and_Heatmap_X_Dictionary> | 
                                            Getting_Value_of_Type_Alias<Transaction_X_Dictionary> | 
                                            Getting_Value_of_Type_Alias<Transaction_Y_Dictionary> | 
                                            Getting_Value_of_Type_Alias<Heatmap_Y_Dictionary>;