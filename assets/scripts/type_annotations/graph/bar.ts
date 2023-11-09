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

var getMonths = function(startDate: Date | string, endDate: Date)
{
    var resultList = [];
    var date = new Date(startDate);
    var endDate = new Date(endDate);
    var monthNameList = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    while (date <= endDate)
    {
        var stringDate = monthNameList[date.getMonth()] + " " + date.getFullYear();
        
        //get first and last day of month
        var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
        var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        
        resultList.push({
            str:stringDate,
            first:firstDay,
            last:lastDay,
        });
        date.setMonth(date.getMonth() + 1);
    }
    
    return resultList;
};

//Note 10-08-2021 is the first day tools started trading, I think
var mos = getMonths('10-08-2021','8-1-2016');