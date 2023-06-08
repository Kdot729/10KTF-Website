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

    Generate_Values_for_Axis(): void;
    Generate_Axis(): void;
    Extra_Functions_to_Modify_Axis?(): void;

    
}

export interface Graph
{
    X_Axis_Class: Record<string, any>;
    Y_Axis_Class: Record<string, any>;
    Coordinates_Class: Record<string, any>;
}