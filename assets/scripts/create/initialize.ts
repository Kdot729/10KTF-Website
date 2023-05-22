import * as interface_casting from "../type_casting/interface"
import * as subclass from "../graph/subclasses"
import * as generic_functions from "../generic/generic_functions";

function Initialize_Graph(): void
{

    Determine_Graph()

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

    let Maximum_Plot = graph.Get_Max_Value(graph["Data"], graph["Index_Y_Axis"])

    // console.log(Maximum_Plot)

    
    let X_Values = graph.Create_X_Values(graph["Index_X_Axis"])

    let Y_Values = graph.Create_Y_Values(graph["Index_Y_Axis"])
    let {SVG_Container, Margin_Dictionary, Graph_Container}: Record<string, Record<string, number>> = graph.Create_Container()
    let svg = graph.Create_SVG_Graph(SVG_Container, Margin_Dictionary)

    graph.Create_Graph_Titles(svg, Graph_Container, Margin_Dictionary)

    let X_Axis_Generator = graph.Generate_X_Axis(Graph_Container["Width"])
    graph.Render_X_Axis(svg, graph.Create_X_Axis(X_Axis_Generator), Graph_Container["Height"])

    

    let Y_Axis_Generator = graph.Generate_Y_Axis(Graph_Container["Height"], Maximum_Plot)
    graph.Render_Y_Axis(svg, graph.Create_Y_Axis(Y_Axis_Generator))


    graph.Append_Y_Grid_Lines(svg, graph.Create_Y_Grid_Lines(Y_Axis_Generator))

    //Important Currently testing everything below

    graph.Check_for_Colors()
    graph.Create_Coordinates(svg, X_Axis_Generator, Y_Axis_Generator)
}



export {Initialize_Graph}