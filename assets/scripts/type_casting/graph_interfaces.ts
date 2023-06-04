import * as type_casting from "./type"
import * as interface_casting from "./interface"
// export interface Setup_Coordinates
// {
//     X_Axis: d3.Axis<d3.AxisDomain>;
//     Y_Axis: d3.Axis<d3.AxisDomain>;
//     svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;
//     Plot_Coordinates(): void

// }

export interface Setup_Axis
{
    Number_of_Ticks: number;
    Class_Name_for_Axis: string;
    Second_Parameter_for_Translating_Axis: number;

    Generate_Axis(): void;

    
}