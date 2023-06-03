import * as type_casting from "./type"
import * as interface_casting from "./interface"
export interface Setup_Coordinates
{
    X_Axis: d3.Axis<d3.AxisDomain>;
    Y_Axis: d3.Axis<d3.AxisDomain>;
    svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;
    Plot_Coordinates(): void

}

export interface Setup_Axis
{

    Axis_Generator: type_casting.Axis_Generator_Type;
    Generated_Axis: d3.Axis<d3.AxisDomain>;
    Key_to_Loop_Axis: string;
    Number_of_Ticks: number;
    Data: type_casting.Data_Type;

    Generate_Values_for_Axis(): void;
    Generate_Axis(): void;
    Render_Axis(): void;

    Get_Axis_Generator: type_casting.Axis_Generator_Type;
    Get_Generated_Axis: d3.Axis<d3.AxisDomain>
    
}