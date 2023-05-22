import * as d3 from 'd3';
import * as layout from "./layout";
import * as $ from "jquery";
// import {Container} from "./interface"
// import {ETH} from "./type"
import * as interface_casting from "../type_casting/interface"

function Create_Basic_Scatter(Scatter_Data: interface_casting.Basic_Scatter[])
{
    // // let Scatter_Data = Get_Data_from_Script()

    // let Maximum_Plot = layout.Get_Max_Value(Scatter_Data, "ETH")
    // // let Maximum_Plot: number = d3.max(Scatter_Data.map((row: ETH): number => {return row["ETH"]}))

    // //Note Deconstructing object into 3 separate objects
    // let {SVG_Container, Margin_Dictionary, Graph_Container}: Record<string, Record<string, number>> = layout.Create_Container()
    
    // let X_Values = layout.Create_X_Values("Date")

    // let Y_Values = layout.Create_Y_Values("ETH")



    // let svg = layout.Create_SVG_Graph(SVG_Container, Margin_Dictionary)

    // let X_Axis_Generator = layout.Generate_X_Axis(Graph_Container["Width"])
    // let Y_Axis_Generator = layout.Generate_Y_Axis(Graph_Container["Height"], Maximum_Plot)
    
    // layout.Create_Graph_Titles(svg, Graph_Container, Margin_Dictionary)

    // layout.Render_X_Axis(svg, layout.Create_X_Axis(X_Axis_Generator), Graph_Container["Height"])
    // layout.Render_Y_Axis(svg, layout.Create_Y_Axis(Y_Axis_Generator))

    // layout.Append_Y_Grid_Lines(svg, layout.Create_Y_Grid_Lines(Y_Axis_Generator))

    // let Circle_X_Coordinate = (Array_Index: interface_casting.Basic_Scatter) => layout.Plot_X_Coordinate(X_Axis_Generator, X_Values, Array_Index)
    // let Circle_Y_Coordinate = (Array_Index: interface_casting.Basic_Scatter) => layout.Plot_Y_Coordinate(Y_Axis_Generator, Y_Values, Array_Index)  

    // //Note Create plots
    // svg.selectAll("circle")
    //     .data(Scatter_Data)
    //     .enter()
    //     .append("circle")
    //     .attr("cx", Circle_X_Coordinate)
    //     .attr("cy", Circle_Y_Coordinate)
    //     .style("fill", "blue")

    //     //Note Determine size of circle
    //     .attr("r", 5);
    
    
    //Important implementing everything under here
}


export {Create_Basic_Scatter}