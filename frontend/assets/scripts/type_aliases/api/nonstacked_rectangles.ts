import { Year_Month_Day } from "../date";
import { Getting_Value_of_Type_Alias, Index_Signature_REST_API, Index_Signature_Rectangle } from "../generic";
import { Axis_Dictionary, ETH_Dictionary, ETH_Tuple, Rest_API, Sequential_Scale } from "./api";

//#region No Index Signature
export type No_Index_Signature_Scatter =
{   
    "Date": Year_Month_Day;
    "Hash": string;
    "Seller": string;
    "Buyer": string;
} & ETH_Dictionary;
//#endregion

//#region Key of No Index Signature
type Scatter_Keys = keyof No_Index_Signature_Scatter;
//#endregion

//#region X Axis
type Scatter_X_Literal = Extract<Scatter_Keys, "Date">;

export type Non_Stacked_Rectangle_X_Literals = Scatter_X_Literal;

export type Scatter_X_Dictionary = Axis_Dictionary<"Date", Year_Month_Day[]>;

export type Non_Stacked_Rectangle_X_Array = Getting_Value_of_Type_Alias<Scatter_X_Dictionary>;
//#endregion

//#region Y Axis
type Scatter_Y_Literal = Extract<Scatter_Keys, "ETH">;

export type Non_Stacked_Rectangle_Y_Literals = Scatter_Y_Literal;

type Non_Stacked_Rectangle_Y_Array = Getting_Value_of_Type_Alias<ETH_Tuple>;
//#endregion

//#region Axis
export type Non_Stacked_Rectangle_XY_Dictionary = Scatter_X_Dictionary | ETH_Tuple;

export type Non_Stacked_Rectangle_XY_Array = Non_Stacked_Rectangle_X_Array | Non_Stacked_Rectangle_Y_Array;
//#endregion

//#region Index Signature
export type Index_Signature_Scatter = Index_Signature_Rectangle<No_Index_Signature_Scatter>;
//#endregion

export type Skipping_Scatter_Keys = [];

//#region No Index Signature JSON
export type No_Index_Signature_Scatter_JSON = Rest_API<Scatter_X_Dictionary, 
                                                    ETH_Tuple, 
                                                    No_Index_Signature_Scatter, 
                                                    Sequential_Scale, 
                                                    Skipping_Scatter_Keys>;
//#endregion

export type Non_Stacked_Rectangle_JSON_Keys = keyof No_Index_Signature_Scatter_JSON;

//#region Index Signature JSON
export type Index_Signature_Scatter_JSON = Index_Signature_REST_API<No_Index_Signature_Scatter_JSON>;

export type Index_Signature_Non_Stacked_Rectangles_JSON = No_Index_Signature_Scatter_JSON;   
//#endregion