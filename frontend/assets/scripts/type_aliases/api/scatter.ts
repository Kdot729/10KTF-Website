import { Year_Month_Day } from "../date";
import { Axis_Data, ETH, ETH_Key } from "./api";
export interface Data_Format_of_Basic_Scatter extends ETH
{   
    "Date": Year_Month_Day;
    "Hash": string;
    "Seller": string;
    "Buyer": string;
};

export type Scatter_Columns_Names = keyof Data_Format_of_Basic_Scatter;

type Scatter_X_Key = keyof Pick<Data_Format_of_Basic_Scatter, "Date">

export type Scatter_X_Axis = Axis_Data<Scatter_X_Key, Year_Month_Day>;

export type Scatter_Skip = [];