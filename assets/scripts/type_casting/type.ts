import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume, Data_Format_of_Transactions_Bar, Data_Format_of_Heatmap} from "./interface";
import * as d3 from 'd3';

export type ETH = {"ETH": number };

export type Total_Month_Sum = {"Total Month Sum": number} 

export interface Y_Axis_is_String_or_Number {
    [key: string]: string | number;

  }


export type Axis_Generator_Type = d3.ScaleTime<number, number, never> | d3.ScaleBand<string> | d3.ScaleLinear<number, number, never>;


export type Data_Type = Data_Format_of_Basic_Scatter | Data_Format_of_Monthly_Volume | Data_Format_of_Transactions_Bar | Data_Format_of_Heatmap

export type Hex_Color = `#${string}`;

export type RGB_Color = `rgb(${number}, ${number}, ${number})`;

export type Hex_or_RGB = Hex_Color | RGB_Color;