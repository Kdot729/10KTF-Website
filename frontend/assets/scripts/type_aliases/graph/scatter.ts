import { Year_Month_Day } from "../date";
import { Axis_Data } from "./api";
export interface Data_Format_of_Basic_Scatter
{   
    "Date": Year_Month_Day;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
};

export type Scatter_Columns_Names = keyof Data_Format_of_Basic_Scatter;

export type Scatter_X_Axis = Axis_Data<"Date", Year_Month_Day>;

//Note The tuple is 8 to 1 because we actually subtract 1. The y tick will render 7 to 1
type Scatter_Y_Axis =  Axis_Data<"Date", [8, 7, 6, 5, 4, 3, 2, 1]>;