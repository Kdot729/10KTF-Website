import { Base_Graph } from "./superclass";
import {Create_Basic_Scatter} from "../create/scatter"
import { Create_Volume_Bar_Graph } from "../create/bar"
import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
import * as d3 from 'd3';
export class Basic_Scatter_Class extends Base_Graph
{

    constructor()
    {
        super();
        this.Index_X_Axis = "Date"
        this.Index_Y_Axis = "ETH"
    }

    Create_X_Axis(X_Axis_Generator: d3.ScaleTime<number, number, never>): d3.Axis<d3.AxisDomain>
    {
        return d3.axisBottom(X_Axis_Generator)
                .ticks(20)
                //Note Get the "Month-Year"
                .tickFormat(d3.timeFormat('%b-%y'))

    }

    Generate_X_Axis(Graph_Width: number): d3.ScaleTime<number, number, never>
    {
        return d3.scaleTime()
                    //TODO Make beginning date dynamic. "2021-10-08" is when tools started trading. Other items started trading on different days
                    .domain([new Date("2021-10-08T00:00"), new Date()])

                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                    .range([0, Graph_Width * 0.95]);
    }

    Generate_Y_Axis(Graph_Height: number, Maximum_Plot: number): d3.ScaleLinear<number, number, never>
    {
        return d3.scaleLinear()
                    .domain([0, Math.ceil(Maximum_Plot + 5)])
                    .range([Graph_Height, 0]);
    }

    Create_Coordintes()
    {

    }

    Plot_X_Coordinate(X_Axis_Generator: d3.ScaleTime<number, number, never>, Arrow_X_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        return X_Axis_Generator(Arrow_X_Values(Array_Index))
    }

    Plot_Y_Coordinate(Y_Axis_Generator: d3.ScaleLinear<number, number, never>, Arrow_Y_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        return Y_Axis_Generator(Arrow_Y_Values(Array_Index))
    }   

    // Plot_Coordinates()
    // {
    //      //Note Create plots
    //     svg.selectAll("circle")
    //         .data(graph["Data"])
    //         .enter()
    //         .append("circle")
    //         .attr("cx", Circle_X_Coordinate)
    //         .attr("cy", Circle_Y_Coordinate)
    //         .style("fill", "blue")

    //         //Note Determine size of circle
    //         .attr("r", 5);
    // }


}

export class Volume_Monthly_Class extends Base_Graph
{

    constructor()
    {
        super();
        this.Index_X_Axis = "Month Year"
        this.Index_Y_Axis = "Total Month Sum"
    }

    Create_X_Axis(X_Axis_Generator: d3.ScaleBand<string>): d3.Axis<d3.AxisDomain>
    {
        return d3.axisBottom(X_Axis_Generator)
                .ticks(20);           
    }

    Generate_X_Axis(Graph_Width: number): d3.ScaleBand<string>
    {
        return d3.scaleBand()
        
        // layout.Create_X_Values("Month Year")
                .domain(this["Data"].map((Bar_Data: any) => Bar_Data["Month Year"]))
                .range([0, Graph_Width * 0.95])
                .padding(0.05);
    }

    Generate_Y_Axis(Graph_Height: number, Maximum_Plot: number): d3.ScaleLinear<number, number, never>
    {
        return d3.scaleLinear()
                    //Note Round the number to the nearest hundred
                    .domain([0, Math.ceil(Maximum_Plot /100)*100])
                    .range([Graph_Height, 0]);
    }



}
