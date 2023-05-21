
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

export interface Container
{
    SVG_Container: Object,
    Margin_Dictionary: Object,
    Graph_Container: Object
}