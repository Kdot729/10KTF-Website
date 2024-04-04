import { Year_Month_Day } from "../date";
import { Axis_Data, ETH_Dictionary } from "./api";

export type No_Index_Signature_Scatter =
{   
    "Date": Year_Month_Day;
    "Hash": string;
    "Seller": string;
    "Buyer": string;
} & ETH_Dictionary;

export type Scatter_Keys = keyof No_Index_Signature_Scatter;

export type Index_Signature_Scatter =
{   
    readonly [key: string]: Year_Month_Day | string | number;
} & No_Index_Signature_Scatter;

type Scatter_X_Key = keyof Pick<No_Index_Signature_Scatter, "Date">

export type Scatter_X_Axis = Axis_Data<Scatter_X_Key, Year_Month_Day>;

export type Skipping_Scatter_Keys = [];