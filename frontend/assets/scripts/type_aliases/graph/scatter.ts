import { Year_Month_Day } from "../date";
export interface Data_Format_of_Basic_Scatter
{   
    "Date": Year_Month_Day;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
};

export type Scatter_Columns_Names = keyof Data_Format_of_Basic_Scatter
