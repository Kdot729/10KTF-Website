import * as created_interface from "./interface";
import * as d3 from 'd3';

export type ETH = {"ETH": number };

export type Total_Month_Sum = {"Total Month Sum": number} 

export interface Y_Axis_is_Number {
    [key: string]: number | string;

  }


export type Type_of_X_Axis = d3.ScaleTime<number, number, never> | d3.ScaleBand<string>

export type Return_Type_of_X_Axis = d3.ScaleTime<number, number, never> | d3.ScaleBand<string>
export type Return_Type_of_Y_Axis = d3.ScaleLinear<number, number, never>

export type Graph_Speficity = created_interface.Monthly_Volume | created_interface.Basic_Scatter

// export type Type_of_Create_X_Axis = (X_Axis_Generator: Type_of_X_Axis) => d3.Axis<d3.AxisDomain>
// export type Type_of_Create_Y_Axis = (Y_Axis_Generator: d3.ScaleLinear<number, number, never>) => d3.Axis<d3.AxisDomain>

// export type Type_of_Generate_X_Axis = (Graph_Width: number) => Return_Type_of_X_Axis
// export type Type_of_Generate_Y_Axis = (Graph_Height: number, Maximum_Plot: number) => Return_Type_of_Y_Axis