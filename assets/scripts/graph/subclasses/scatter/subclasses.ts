import { Base_Graph } from "../../superclass";
import * as interface_casting from "../../../type_casting/interface"
import * as type_casting from "../../../type_casting/type"
import * as d3 from 'd3';

export class Basic_Scatter_Class extends Base_Graph implements interface_casting.Axis_Generator
{
    X_Axis_Generator: d3.ScaleTime<number, number, never>;
    Y_Axis_Generator: d3.ScaleLinear<number, number, never>;
    Number_of_Ticks_X: number;
    
    constructor()
    {
        super();
        this.Key_for_X_Axis = "Date";
        this.Key_for_Y_Axis = "ETH";
        this.Number_of_Ticks_X = 20;
    }


    


    Create_X_Coordinates(Array_Index: interface_casting.Basic_Scatter): number
    {

        let Arrow_Function_for_Coordinates = (Array_Index: interface_casting.Basic_Scatter): Date => new Date(Array_Index[this["Key_for_X_Axis"]])

        return this["X_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));
    }

    Create_Y_Coordinates(Array_Index: interface_casting.Basic_Scatter): number
    {
        
        let Arrow_Function_for_Coordinates = (Array_Index: interface_casting.Basic_Scatter): number => Array_Index[this["Key_for_Y_Axis"]] as number;

        return this["Y_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));

    }   



    Plot_Coordinates(): void
    {

        let Arrow_Function_Plotting_X = (Array_Index: interface_casting.Basic_Scatter) => 
                                                                                {
                                                                                    return this.Create_X_Coordinates(Array_Index)
                                                                                }

        let Arrow_Function_Plotting_Y = (Array_Index: interface_casting.Basic_Scatter) => {
                                                                                    return this.Create_Y_Coordinates(Array_Index)
                                                                                }
        //Note Create plots
        //Note This loops 
        this["svg"].selectAll("circle")
                    .data(this["Data"])
                    .enter()
                    .append("circle")
                    .attr("cx", Arrow_Function_Plotting_X)
                    .attr("cy", Arrow_Function_Plotting_Y)
                    .style("fill", "blue")

                    //Note Determine size of circle
                    .attr("r", 5);
    }



}