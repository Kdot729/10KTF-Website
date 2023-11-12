export type Month_Year_Format = `${string}-${number}`;

export interface Data_Format_of_Monthly_Volume
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Month Year": Month_Year_Format;
    "Monday": number;
    "Tuesday": number;
    "Wednesday": number;
    "Thrusday": number;
    "Friday": number;
    "Saturday": number;
    "Sunday": number;
    "Total Month Sum": number;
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

let Abbreviated_Months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const

type Abbreviated_Months = typeof Abbreviated_Months[number]

let Years_Since_Trading = [2021, 2022, 2023] as const

type Years_Since_Trading = typeof Years_Since_Trading[number]

type Month_Year = `${Abbreviated_Months}-${Years_Since_Trading}`;

type Cumulative_ETH = "Cumulative ETH"
type Non_Cumulative_ETH = `Non ${Cumulative_ETH}`

let Weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const

type Weekdays = typeof Weekdays[number]

type Weekday_ETH =  {
                    [key in Weekdays]:  {
                                            Cumulative_ETH: string, 
                                            Non_Cumulative_ETH: number
                                        }
                    }
// TODO Look up nested type signature. See if you can create a nested type signature for Monthly Volume

type Monthly_Volume =   {
                            [key in Month_Year]: Weekday_ETH
                        }
