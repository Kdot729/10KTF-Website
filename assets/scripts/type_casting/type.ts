import * as interface_casting from "./interface";
import * as d3 from 'd3';

export type ETH = {"ETH": number };

export type Total_Month_Sum = {"Total Month Sum": number} 

export interface Y_Axis_is_String_or_Number {
    [key: string]: string | number;

  }


export type Axis_Generator_Type = d3.ScaleTime<number, number, never> | d3.ScaleBand<string> | d3.ScaleLinear<number, number, never>;


export type Data_Type = interface_casting.Data_Format_of_Basic_Scatter | interface_casting.Data_Format_of_Monthly_Volume 

export type Hex_Color = `#${string}`;