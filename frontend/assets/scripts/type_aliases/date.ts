import { Map_Key_to_Value } from "./generic";

const Abbreviated_Months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

type Abbreviated_Months = typeof Abbreviated_Months[number];

const Years_Since_Trading = [2021, 2022, 2023, 2024] as const;

type Years_Since_Trading = typeof Years_Since_Trading[number];

export type Month_Year_Format = `${Abbreviated_Months}-${Years_Since_Trading}`;

export const Non_Abbreviated_Day_of_Week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export type Non_Abbreviated_Day_of_Week_Union = typeof Non_Abbreviated_Day_of_Week[number];

export type Non_Abbreviated_Day_of_Week_Tuple = typeof Non_Abbreviated_Day_of_Week;

export type Day_of_Week_ETH = Map_Key_to_Value<Non_Abbreviated_Day_of_Week_Union, number>

const Abbreviated_Day_of_Week = ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"] as const;

export type Abbreviated_Day_of_Week = typeof Abbreviated_Day_of_Week[number];

export const Abbreviated_Day_of_Week_Dictionary = 
{
    "1": "Mon",
    "2": "Tues", 
    "3": "Wed", 
    "4": "Thurs", 
    "5": "Fri", 
    "6": "Sat", 
    "7": "Sun"
} as const

export type Numbered_Day_of_Week = keyof typeof Abbreviated_Day_of_Week_Dictionary

export type Numbered_Day_of_Week_ETH = Map_Key_to_Value<Numbered_Day_of_Week, number>

export type Year_Month_Day = `${Years_Since_Trading}-${number}-${number}`;

export type Month_Year_Dictionary = {"Month Year": Month_Year_Format};