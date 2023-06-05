import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume} from "../../../type_casting/interface"
import * as type_casting from "../../../type_casting/type"
import {X_Axis_of_Basic_Scatter} from "../../axis/x_axis/subclasses/basic_scatter_x_axis"
import {X_Axis_of_Monthly_Volume_Bar} from "../../axis/x_axis/subclasses/monthly_volume_bar_x_axis"
import {Y_Axis_of_Basic_Scatter} from "../../axis/y_axis/subclasses/basic_scatter_y_axis"
import {Y_Axis_of_Monthly_Volume_Bar} from "../../axis/y_axis/subclasses/monthly_volume_bar_y_axis"
import * as Graph_Data from "../../graph_data"
import {Page_Container} from "../../page_container"
import {Graph_Color_Coordinates} from "../../color"
import * as d3 from 'd3';


export class Basic_Scatter_Coordinates
{

    X_Axis_Keep_to_Loop: string;
    X_Axis_Generator: d3.ScaleTime<number, number, never>;

    Y_Axis_Keep_to_Loop: string;
    Y_Axis_Generator: d3.ScaleLinear<number, number, never>;

    constructor()
    {
        let Data_Object = new Graph_Data.Data_for_Basic_Scatter();

        let X_Axis_Object =  new X_Axis_of_Basic_Scatter()
        this["X_Axis_Keep_to_Loop"] = Data_Object.Get_Key_to_Loop_X_Axis;;
        this["X_Axis_Generator"] = X_Axis_Object.Get_Axis_Generator as d3.ScaleTime<number, number, never>;

        let Y_Axis_Object = new Y_Axis_of_Basic_Scatter();
        this["Y_Axis_Keep_to_Loop"] = Data_Object.Get_Key_to_Loop_Y_Axis;
        this["Y_Axis_Generator"] = Y_Axis_Object.Get_Axis_Generator as d3.ScaleLinear<number, number, never>;
        
    }

    Create_X_Coordinates(Array_Index: Data_Format_of_Basic_Scatter): number
    {
        let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): Date => new Date(Array_Index[this["X_Axis_Keep_to_Loop"]])

        return this["X_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));
    }

    Create_Y_Coordinates(Array_Index: Data_Format_of_Basic_Scatter): number
    {
        let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): number => Array_Index[this["Y_Axis_Keep_to_Loop"]] as number;

        return this["Y_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));

    }   



    Plot_Coordinates(): void
    {

        let svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any> = new Page_Container().Get_svg;
        let Basic_Scatter_Data = Graph_Data.Data_for_Basic_Scatter.Get_Data_from_Script_Tag;

        let Arrow_Function_Plotting_X = (Array_Index: Data_Format_of_Basic_Scatter) => 
                                                                                {

                                                                                    return this.Create_X_Coordinates(Array_Index)
                                                                                }

        let Arrow_Function_Plotting_Y = (Array_Index: Data_Format_of_Basic_Scatter) => {
                                                                                    return this.Create_Y_Coordinates(Array_Index)
                                                                                }
        //Note Create plots
        //Note This loops 
        svg.selectAll("circle")
            .data(Basic_Scatter_Data)
            .enter()
            .append("circle")
            .attr("cx", Arrow_Function_Plotting_X)
            .attr("cy", Arrow_Function_Plotting_Y)
            .style("fill", "blue")

            //Note Determine size of circle
            .attr("r", 5);
    }
}