import * as type_casting from "./type"
import * as interface_casting from "./interface"
export interface Setup_Coordinates
{
    X_Axis: d3.Axis<d3.AxisDomain>;
    Y_Axis: d3.Axis<d3.AxisDomain>;
    svg: any;
    Plot_Coordinates(): void

}

export interface Setup_Axis
{
    Generate_Values_for_Axis(): void
    Generate_Axis(): void
    // Axis_Generator: type_casting.Axis_Generator_Type;
    // Axis: d3.Axis<d3.AxisDomain>;
    // Number_of_Ticks: number;
    // Key_for_Axis: string;
    
}