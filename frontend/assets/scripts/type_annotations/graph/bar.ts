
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
}   & Full_Day_of_Week_Format;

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


let Full_Day_of_Week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

type Full_Day_of_Week = typeof Full_Day_of_Week[number];

type Weekday_Values =   {
                            "Cumulative ETH": number, 
                            "Non_Cumulative_ETH": number
                        };

type Full_Day_of_Week_Format =  {
                            [key in Full_Day_of_Week]: number
                        };

export type Monthly_Volume_Format =     {
                                            [key in Month_Year]: Full_Day_of_Week_Format
                                        };
