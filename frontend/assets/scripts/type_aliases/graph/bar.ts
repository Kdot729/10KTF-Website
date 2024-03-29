import { Abbreviated_Day_of_Week_Alias, Day_of_Week_ETH, Month_Year } from "../date";
import { X_Axis_Data } from "./api";

export type Stacked_Bars_Parameters = 
{
    Data: Record<Possible_Stacked_Bar_Dictionary_Keys, Stacked_Bar_Dictionary>;
    X_Axis_Key: Month_Year | string;
};

export type Possible_Stacked_Bar_Dictionary_Keys = keyof Monthly_Volume_Dictionary | keyof Transactions_Dictionary;
type Stacked_Bar_Dictionary = Monthly_Volume_Dictionary |  Transactions_Dictionary;

export type Monthly_Volume_Dictionary = 
{
    "Month Year": Month_Year;
    "Total Month Sum": number;
}   & Day_of_Week_ETH;

type Transactions_Dictionary =  {
                                    "Address": string;
                                    "Sold": number;
                                    "Bought": number;
                                    "Total Transactions": number;
                                };

type Heatmap_Dictionary =   {
                                "Month Year": Month_Year;
                            } & Numbered_Day_of_Week;

type Numbered_Day_of_Week = {[Day in keyof Abbreviated_Day_of_Week_Alias]: number};

export type Volume_X_Axis = X_Axis_Data<"Month Year", Month_Year>;

export type Transactions_X_Axis = X_Axis_Data<"Address", string>;

export type Heatmap_X_Axis = X_Axis_Data<"Month Year", Month_Year>;