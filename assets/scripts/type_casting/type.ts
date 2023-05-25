import * as created_interface from "./interface";
import * as d3 from 'd3';

export type ETH = {"ETH": number };

export type Total_Month_Sum = {"Total Month Sum": number} 

export interface Y_Axis_is_Number {
    [key: string]: number | string;

  }


export type X_Axis_Generator_Type = d3.ScaleTime<number, number, never> | d3.ScaleBand<string>
export type Y_Axis_Generator_Type = d3.ScaleLinear<number, number, never>

export type Graph_Speficity = created_interface.Monthly_Volume | created_interface.Basic_Scatter

export type Hex_Color = `#${string}`;