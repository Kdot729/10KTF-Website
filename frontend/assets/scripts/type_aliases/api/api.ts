import { Heatmap_Y_Dictionary, Transaction_Y_Dictionary, Stacked_Rectangles_Coordinates_Data, Stacked_Rectangles_Skipped_Keys, Stacked_Rectangle_X_Dictionary, Stacked_Rectangle_X_Literals, Stacked_Rectangle_JSON_Literals, Index_Signature_Stacked_Rectangles_JSON, Stacked_Rectangle_Axis_Values, Stacked_Rectangle_Ordinal_Domiain, Typeof_Heatmap_Y_Axis, Stacked_Rectangle_XY_Array, Stacked_Rectangle_Y_Literals } from "./stacked_rectangles";
import { Index_Signature_Scatter, Skipping_Scatter_Keys, Scatter_X_Dictionary, Index_Signature_Non_Stacked_Rectangles_JSON, Non_Stacked_Rectangle_X_Literals, Non_Stacked_Rectangle_X_Array, Non_Stacked_Rectangle_JSON_Literals } from "./nonstacked_rectangles";
import { Getting_Key_of_Type_Alias, Getting_Value_of_Type_Alias, Map_Key_to_Value, Y_Tuple } from "../generic";
import { Month_Year_Format } from "../date";

//#region ETH
export type ETH_Dictionary = {"ETH": number};

export type ETH_Tuple = Map_Key_to_Value<ETH_Literal, Y_Tuple>

export type ETH_Literal = Getting_Key_of_Type_Alias<ETH_Dictionary, "ETH">;

export type Linear_ETH = Getting_Value_of_Type_Alias<ETH_Tuple>
//#endregion

//#region X Axis
export type X_Scale_Band = string | Month_Year_Format

export type X_Literals = Non_Stacked_Rectangle_X_Literals | Stacked_Rectangle_X_Literals;

type X_Dictionary = Scatter_X_Dictionary | Stacked_Rectangle_X_Dictionary;
//#endregion

//#region Y Axis
export type Y_Literals = ETH_Literal | Stacked_Rectangle_Y_Literals;

export type Y_Dictionary = (ETH_Tuple | Heatmap_Y_Dictionary | Transaction_Y_Dictionary) & {[key: string]: Typeof_Heatmap_Y_Axis | Y_Tuple};
//#endregion

//#region Axis
export type Axis_Literals = Getting_Key_of_Type_Alias<Index_Signature_JSON, "X Axis" | "Y Axis">;

export type XY_Literals = X_Literals | Y_Literals;

type XY_Array = Non_Stacked_Rectangle_X_Array | Stacked_Rectangle_XY_Array;

export type XY_Dictionary = X_Dictionary | Y_Dictionary;

export type Index_Signature_XY_Dictionary = XY_Dictionary & {[key: string]: XY_Array};
//#endregion

//#region Ordinal
export type Sequential_Scale = readonly [number, number];

export type All_Ordinal_Domain = Sequential_Scale | Stacked_Rectangle_Ordinal_Domiain;
//#endregion

export type Coordinates_Data = Index_Signature_Scatter | Stacked_Rectangles_Coordinates_Data;

export type Skipped_Keys = Skipping_Scatter_Keys | Stacked_Rectangles_Skipped_Keys;

//#region JSON
export type JSON_Literals = Non_Stacked_Rectangle_JSON_Literals & Stacked_Rectangle_JSON_Literals;

export type Index_Signature_JSON = Index_Signature_Non_Stacked_Rectangles_JSON | Index_Signature_Stacked_Rectangles_JSON;
//#endregion

//#region Generic
export type Axis_Dictionary<Axis_Key extends XY_Literals, Axis_Values extends XY_Array> = Record<Axis_Key, Axis_Values>;

export type Rest_API<X extends X_Dictionary, 
                    Y extends Y_Dictionary, 
                    Coordinates extends Coordinates_Data, 
                    Ordinal extends All_Ordinal_Domain, 
                    Skipping extends Skipped_Keys> = 
{
    "X Axis": X;
    "Y Axis": Y;
    "Data to Create Coordinates": Coordinates;
    "Ordinal Domain": Ordinal;
    "Skip Key": Skipping;
};
//#endregion