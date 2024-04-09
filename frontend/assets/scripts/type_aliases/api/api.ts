import { Heatmap_Y_Dictionary, Transaction_Y_Dictionary, Transaction_Keys, Stacked_Rectangles_Coordinates_Data, Stacked_Rectangles_Skipped_Keys, Stacked_Rectangle_X_Dictionary, Stacked_Rectangle_X_Literals, Stacked_Rectangle_JSON_Keys, Index_Signature_Stacked_Rectangles_JSON, Stacked_Rectangle_Axis_Values, Stacked_Rectangle_Ordinal_Domiain, Stacked_Rectangle_Y_Values, Heatmap_Y_Axis_Values } from "./stacked_rectangles";
import { Index_Signature_Scatter, Skipping_Scatter_Keys, Scatter_X_Axis, Scatter_Keys, No_Index_Signature_Scatter_JSON, Index_Signature_Scatter_JSON } from "./nonstacked_rectangles";
import { Getting_Key_of_Type_Alias, Getting_Value_of_Type_Alias, Map_to_Array } from "../generic";
import { Month_Year, Year_Month_Day } from "../date";

//#region ETH
export type ETH_Dictionary = {"ETH": number};

type ETH_Literal = Getting_Key_of_Type_Alias<ETH_Dictionary, "ETH">;

export type ETH_Y_Dictionary = Map_to_Array<ETH_Dictionary>;
//#endregion

//#region X Axis
export type X_Literals = Extract<Scatter_Keys, "Date"> | Stacked_Rectangle_X_Literals;

type X_Dictionary = Scatter_X_Axis | Stacked_Rectangle_X_Dictionary;
//#endregion

//#region Y Axis
type Y_Literals = Extract<Transaction_Keys, "Total Transactions"> | ETH_Literal | "Numbered Day of Week";

export type Y_Dictionary = ETH_Y_Dictionary | Heatmap_Y_Dictionary | Transaction_Y_Dictionary;

export type Y_Values = Getting_Value_of_Type_Alias<ETH_Y_Dictionary> | Getting_Value_of_Type_Alias<Heatmap_Y_Dictionary> | Getting_Value_of_Type_Alias<Transaction_Y_Dictionary>;

type XY_Values = string | Year_Month_Day | Stacked_Rectangle_Y_Values;
//#endregion

//#region Axis
export type Axis_Literals = Getting_Key_of_Type_Alias<Index_Signature_JSON, "X Axis" | "Y Axis">;

export type XY_Literals = X_Literals | Y_Literals;

export type Axis_Values_Alias = Getting_Value_of_Type_Alias<Scatter_X_Axis> | Getting_Value_of_Type_Alias<ETH_Y_Dictionary> | Stacked_Rectangle_Axis_Values;

export type XY_Dictionary = X_Dictionary | Y_Dictionary;

export type Index_Signature_XY_Dictionary = XY_Dictionary & {[key: string]: (string | number)[] | typeof Heatmap_Y_Axis_Values};
//#endregion

//#region Ordinal
export type Sequential_Scale = readonly [number, number];

export type All_Ordinal_Domain = Sequential_Scale | Stacked_Rectangle_Ordinal_Domiain;
//#endregion

export type Coordinates_Data = Index_Signature_Scatter | Stacked_Rectangles_Coordinates_Data;

export type Skipped_Keys = Skipping_Scatter_Keys | Stacked_Rectangles_Skipped_Keys;

//#region JSON
export type JSON_Keys = keyof No_Index_Signature_Scatter_JSON | Stacked_Rectangle_JSON_Keys;

export type Index_Signature_JSON = Index_Signature_Scatter_JSON | Index_Signature_Stacked_Rectangles_JSON;
//#endregion

export type Slicing_Values = XY_Dictionary[] | Stacked_Rectangles_Coordinates_Data[];

//#region Generic
export type Axis_Dictionary<Axis_Key extends XY_Literals, Axis_Values extends XY_Values> = Record<Axis_Key, Axis_Values[]>;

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