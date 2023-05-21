import {Create_Basic_Scatter} from "./scatter"
import {Create_Volume_Bar_Graph} from "./bar"
import * as interface_casting from "../type_casting/interface"
import * as subclass from "../graph/subclasses"
import * as generic_functions from "../generic/generic_functions";

function Initialize_Graph(): void
{

    let graph = Determine_Graph()

}

function Determine_Graph()
{
    //Note 5th index is the graph specificity
    let Graph_Specificity = generic_functions.Split_Url()[5]

    switch (Graph_Specificity) 
    {
        case "basic":
            Create_Graph(new subclass.Basic_Scatter_Class())
            break;
        case "volume":
            Create_Graph(new subclass.Volume_Monthly_Class())
    }
}

function Create_Graph(graph: any)
{
    console.log("ok")
    console.table(graph["Data"])
    let Maximum_Plot = graph.Get_Max_Value(graph["Data"], "ETH")
    graph.Get_Max_Value(graph["Data"], "ETH")
    let X_Values = graph.Create_X_Values("Date")

    let Y_Values = graph.Create_Y_Values("ETH")
    let {SVG_Container, Margin_Dictionary, Graph_Container}: Record<string, Record<string, number>> = graph.Create_Container()
    let svg = graph.Create_SVG_Graph(SVG_Container, Margin_Dictionary)

    let X_Axis_Generator = graph.Generate_X_Axis(Graph_Container["Width"])
    let Y_Axis_Generator = graph.Generate_Y_Axis(Graph_Container["Height"], Maximum_Plot)
    
    graph.Create_Graph_Titles(svg, Graph_Container, Margin_Dictionary)

    graph.Render_X_Axis(svg, graph.Create_X_Axis(X_Axis_Generator), Graph_Container["Height"])
    graph.Render_Y_Axis(svg, graph.Create_Y_Axis(Y_Axis_Generator))

    graph.Append_Y_Grid_Lines(svg, graph.Create_Y_Grid_Lines(Y_Axis_Generator))

    let Circle_X_Coordinate = (Array_Index: interface_casting.Basic_Scatter) => graph.Plot_X_Coordinate(X_Axis_Generator, X_Values, Array_Index)
    let Circle_Y_Coordinate = (Array_Index: interface_casting.Basic_Scatter) => graph.Plot_Y_Coordinate(Y_Axis_Generator, Y_Values, Array_Index)  

    //Note Create plots
    svg.selectAll("circle")
        .data(graph["Data"])
        .enter()
        .append("circle")
        .attr("cx", Circle_X_Coordinate)
        .attr("cy", Circle_Y_Coordinate)
        .style("fill", "blue")

        //Note Determine size of circle
        .attr("r", 5);
}

export {Initialize_Graph}