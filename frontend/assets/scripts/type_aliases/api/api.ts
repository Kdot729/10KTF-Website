import { Index_Signature_Heatmap, Skipping_Heatmap_Keys, Heatmap_Y_Axis, Index_Signature_Monthly_Volume, Skipping_Monthly_Volume_Keys, Transaction_Y_Axis, Index_Signature_Transactions, Transaction_X_Axis, Skipping_Transctions_Keys, Volume_and_Heatmap_X_Axis, Heatmap_Keys, Monthly_Volume_Keys, Transaction_Keys, Heatmap_Y_Axis_Values, Transaction_Ordinal_Domain } from "./stacked_rectangles";
import { Index_Signature_Scatter, Skipping_Scatter_Keys, Scatter_X_Axis, Scatter_Keys } from "./nonstacked_rectangles";
import { Non_Abbreviated_Day_of_Week_Tuple } from "../date";

export type Index_Dictionary = "Data to Create Coordinates" | "Ordinal Domain" | "Skip Key" | `${"X" | "Y"} Axis`;

export type ETH_Dictionary = {"ETH": number};

export type ETH_Key = keyof Pick<ETH_Dictionary, "ETH">;

export type All_Ordinal_Domain = [number, number] | Transaction_Ordinal_Domain | Non_Abbreviated_Day_of_Week_Tuple;

export type Map_to_Array<Type> =  {
                            [Property in keyof Type]: Type[Property][];
                        };

type ETH_Values = Map_to_Array<ETH_Dictionary>;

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

export type X_Key = Extract<Transaction_Keys, "Address"> | Extract<Scatter_Keys, "Date"> | Extract<Heatmap_Keys, "Month Year"> & Extract<Monthly_Volume_Keys, "Month Year">;

type Y_Key = Extract<Transaction_Keys, "Total Transactions"> | ETH_Key | "Numbered Day of Week";

type All_Axis_Keys = X_Key | Y_Key;

type Y_Axis_Values = string | number | Heatmap_Y_Axis_Values;

export type Axis_Dictionary<Axis_Key extends All_Axis_Keys, Axis_Values extends Y_Axis_Values> = Record<Axis_Key, Axis_Values[]>;

type All_X_Axis_Keys = Scatter_X_Axis | Volume_and_Heatmap_X_Axis | Transaction_X_Axis;

type All_Y_Axis_Keys = ETH_Values | Heatmap_Y_Axis | Transaction_Y_Axis;

export type Coordinates_Data = Index_Signature_Scatter | Index_Signature_Monthly_Volume | Index_Signature_Transactions | Index_Signature_Heatmap;

export type Skipped_Keys = Skipping_Scatter_Keys | Skipping_Heatmap_Keys | Skipping_Transctions_Keys | Skipping_Monthly_Volume_Keys;