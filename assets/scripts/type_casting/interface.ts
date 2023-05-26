import * as type_casting from "./type"
export interface Basic_Scatter
{   
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Date": string;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
}

export interface Monthly_Volume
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

export interface Axis_Interface
{
    Create_X_Axis(): void
    Create_Y_Axis(): void

    Generate_X_Axis(): void
    Generate_Y_Axis(): void
}

export interface Axis_Generator
{
    X_Axis_Generator: type_casting.Axis_Generator_Type
    Y_Axis_Generator: type_casting.Axis_Generator_Type
}
