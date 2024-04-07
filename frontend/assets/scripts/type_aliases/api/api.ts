import { Heatmap_Y_Axis, Transaction_Y_Axis, Transaction_Keys, Heatmap_Y_Axis_Values, Transaction_Ordinal_Domain, Stacked_Rectangles_Coordinates_Data, Stacked_Rectangles_Skipped_Keys, All_Stacked_Rectangles_X_Axis, Stacked_Rectangle_X_Keys, Stacked_Rectangle_JSON_Keys, Index_Signature_Stacked_Rectangles_JSON, Stacked_Rectangle_Axis_Values } from "./stacked_rectangles";
import { Index_Signature_Scatter, Skipping_Scatter_Keys, Scatter_X_Axis, Scatter_Keys, No_Index_Signature_Scatter_JSON, Index_Signature_Scatter_JSON } from "./nonstacked_rectangles";
import { Non_Abbreviated_Day_of_Week_Tuple } from "../date";
import { Getting_Value_of_Type_Alias } from "../generic";

export type Index_Dictionary = "Data to Create Coordinates" | "Ordinal Domain" | "Skip Key" | `${"X" | "Y"} Axis`;

export type ETH_Dictionary = {"ETH": number};

export type ETH_Key = keyof Pick<ETH_Dictionary, "ETH">;

export type All_Ordinal_Domain = readonly [number, number] | Transaction_Ordinal_Domain | Non_Abbreviated_Day_of_Week_Tuple;

export type Map_to_Array<Type> =  
{
    [Property in keyof Type]: Type[Property][];
};

export type ETH_Values = Map_to_Array<ETH_Dictionary>;

export type Rest_API<X extends All_X_Axis_Keys, 
                    Y extends All_Y_Axis_Keys, 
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

export type Index_Signature_REST_API<API> = API & {[key: string]: API[keyof API]};

export type X_Key = Extract<Scatter_Keys, "Date"> | Stacked_Rectangle_X_Keys;

type Y_Key = Extract<Transaction_Keys, "Total Transactions"> | ETH_Key | "Numbered Day of Week";

export type All_Axis_Keys = X_Key | Y_Key;

type Y_Axis_Values = string | number | Heatmap_Y_Axis_Values;

export type Axis_Dictionary<Axis_Key extends All_Axis_Keys, Axis_Values extends Y_Axis_Values> = Record<Axis_Key, Axis_Values[]>;

type All_X_Axis_Keys = Scatter_X_Axis | All_Stacked_Rectangles_X_Axis;

export type Axis_Values_Alias = Getting_Value_of_Type_Alias<Scatter_X_Axis> | Getting_Value_of_Type_Alias<ETH_Values> | Stacked_Rectangle_Axis_Values;

type All_Y_Axis_Keys = ETH_Values | Heatmap_Y_Axis | Transaction_Y_Axis;

export type All_Axises = (All_X_Axis_Keys | All_Y_Axis_Keys)[] & {[key: string]: any};

export type Slicing_Values = All_Axises | Stacked_Rectangles_Coordinates_Data;

export type Coordinates_Data = Index_Signature_Scatter | Stacked_Rectangles_Coordinates_Data;

export type Skipped_Keys = Skipping_Scatter_Keys | Stacked_Rectangles_Skipped_Keys;

export type JSON_Keys = keyof No_Index_Signature_Scatter_JSON | Stacked_Rectangle_JSON_Keys;

export type Index_Signature_JSON = Index_Signature_Scatter_JSON | Index_Signature_Stacked_Rectangles_JSON;

export type Axis_Dimension_Alias = keyof Pick<Index_Signature_JSON, "X Axis" | "Y Axis">;