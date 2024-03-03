let Abbreviated_Months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

type Abbreviated_Months = typeof Abbreviated_Months[number];

let Years_Since_Trading = [2021, 2022, 2023, 2024] as const;

type Years_Since_Trading = typeof Years_Since_Trading[number];

export type Month_Year = `${Abbreviated_Months}-${Years_Since_Trading}`;

let Full_Day_of_Week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export type Full_Day_of_Week = typeof Full_Day_of_Week[number];

export type Day_of_Week_ETH = { [key in Full_Day_of_Week]: number };