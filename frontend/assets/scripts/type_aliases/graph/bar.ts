import { Day_of_Week_ETH, Month_Year } from "../date";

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
