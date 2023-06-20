import * as type_casting from "./type"
export interface Data_Format_of_Basic_Scatter
{   
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Date": string;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
}

export interface Data_Format_of_Monthly_Volume
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Month Year": string;
    "Monday": number;
    "Tuesday": number;
    "Wednesday": number;
    "Thrusday": number;
    "Friday": number;
    "Saturday": number;
    "Sunday": number;
    "Total Month Sum": number;
}

export interface Data_Format_of_Transactions_Bar
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Address": string;
    "Sold": number;
    "Bought": number;
    "Total Transactions": number;

}

export interface Data_Format_of_Heatmap
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Month Year": string;
    "Weekday": string;
    "ETH": number;
}
