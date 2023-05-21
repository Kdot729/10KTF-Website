import  *  as created_interface from "./interface";


export type ETH = {"ETH": number };

export type Total_Month_Sum = {"Total Month Sum": number} 

export interface Y_Axis_is_Number {
    [key: string]: number | string;

  }
// export type Y_Axis_is_Number = ETH | Total_Month_Sum

// export type Y_Axis_is_Number = Record<string, number | string>

export type Graph_Speficity = created_interface.Monthly_Volume | created_interface.Basic_Scatter
