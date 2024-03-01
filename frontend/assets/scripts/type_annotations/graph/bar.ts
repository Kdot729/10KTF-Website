
export type Stacked_Bars_Parameters = 
{
    Data: Record<Possible_Stacked_Bar_Dictionary_Keys, Stacked_Bar_Dictionary>;
    X_Axis_Key: Month_Year | string;
};

export type Possible_Stacked_Bar_Dictionary_Keys = keyof Monthly_Volume_Dictionary | keyof Transactions_Dictionary;
type Stacked_Bar_Dictionary = Monthly_Volume_Dictionary |  Transactions_Dictionary;

export type Monthly_Volume_Dictionary = {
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

type Montly_Volume_Data = {
    readonly [key in keyof(Monthly_Volume_Dictionary)]: Monthly_Volume_Dictionary[key];
};

type Tranasctions_Data = {
    readonly [key in keyof(Transactions_Dictionary)]: Transactions_Dictionary[key];
};

type Transactions_Dictionary =  {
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
