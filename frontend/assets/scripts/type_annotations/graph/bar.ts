
export type Stacked_Bar_Data = Data_Format_of_Monthly_Volume | Data_Format_of_Transactions_Bar;
export interface Data_Format_of_Monthly_Volume
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Month Year": Month_Year;
    "Monday": number;
    "Tuesday": number;
    "Wednesday": number;
    "Thrusday": number;
    "Friday": number;
    "Saturday": number;
    "Sunday": number;
    "Total Month Sum": number;
};


type Transctions_Dictionary_Key = "Address" | "Sold" | "Bought" | "Total Transactions";

type Tranasctions_Data = {
    [key in Transctions_Dictionary_Key]: Transactions_Dictionary[key];
};

type Transactions_Dictionary = {
    "Address": string;
    "Sold": number;
    "Bought": number;
    "Total Transactions": number;
};


export interface Data_Format_of_Transactions_Bar
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Address": string;
    "Sold": number;
    "Bought": number;
    "Total Transactions": number;
};

let Abbreviated_Months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

type Abbreviated_Months = typeof Abbreviated_Months[number];

let Years_Since_Trading = [2021, 2022, 2023, 2024] as const;

type Years_Since_Trading = typeof Years_Since_Trading[number];

export type Month_Year = `${Abbreviated_Months}-${Years_Since_Trading}`;


let Weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

type Weekdays = typeof Weekdays[number];

type Weekday_Values =   {
                            "Cumulative ETH": number, 
                            "Non_Cumulative_ETH": number
                        };

type Weekdays_Format =  {
                            [key in Weekdays]: Weekday_Values
                        };

export type Monthly_Volume_Format =     {
                                            [key in Month_Year]: Weekdays_Format
                                        };
