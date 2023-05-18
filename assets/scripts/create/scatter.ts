import * as d3 from 'd3';
import * as layout from "./layout";
import * as $ from "jquery";
import {Get_Data} from "./generic_functions"
import {Container} from "./interface"
import {ETH} from "./type"

function Create_Basic_Scatter()
{
    //Important copy and pasted "type Index" from "generic_functions.ts" need to fix 

    let data  = Get_Data()

    //Not sure how to type cast his
    let Maximum_Plot: number = d3.max(data.map((data: ETH): number => 
                                        {
                                            return data["ETH"]
                                        }
                                        ))
    console.log(Maximum_Plot)
    // console.log(typeof(Maximum_Plot))
    // console.log(Maximum_Plot)
    


    //Note Deconstructing object into 3 objects
    let {SVG_Container, Margin_Dictionary, Graph_Container}: Record<string, Record<string, number>> = layout.Create_Container()
    console.log(SVG_Container)
    
    
    
    
    
    //Important Uncomment below
    // let Arrow_X_Values = (Array_Index: any) => new Date(Array_Index["Date"]);
    // let Arrow_Y_Values = (Array_Index: any)=> Array_Index["ETH"];
    
    // let svg: any = layout.Create_SVG_Graph(SVG_Container, Margin_Dictionary)

    // let X_Axis_Generator = layout.Generate_X_Axis(Graph_Container["Width"])
    // let Y_Axis_Generator = layout.Generate_Y_Axis(Graph_Container["Height"], Maximum_Plot)
    
    // layout.Create_Graph_Titles(svg, Graph_Container, Margin_Dictionary)

    // layout.Render_X_Axis(svg, layout.Create_X_Axis(X_Axis_Generator), Graph_Container["Height"])
    // layout.Render_Y_Axis(svg, layout.Create_Y_Axis(Y_Axis_Generator))

    // layout.Append_Y_Grid_Lines(svg, layout.Create_Y_Grid_Lines(Y_Axis_Generator))

    // //Note Create plots
    // svg.selectAll("circle")
    // .data(data)
    // .enter()
    // .append("circle")
    // .attr("cx", (Array_Index: any) => layout.Plot_X_Coordinate(X_Axis_Generator, Arrow_X_Values, Array_Index))
    // .attr("cy", (Array_Index: any) => layout.Plot_Y_Coordinate(Y_Axis_Generator, Arrow_Y_Values, Array_Index))
    // .style("fill", "red")

    // //Note Determine size of circle
    // .attr("r", 5);
}


export {Create_Basic_Scatter}