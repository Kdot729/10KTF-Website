import {Check_Screen_Size} from "../sidebar/screen.js"
import {Container} from "./interface.js"

import * as d3 from 'd3';
export function Create_Graph_Titles(svg: any, Graph_Container: Record<string, number>, Margin_Dictionary: Record<string, number>): void
{
    // console.log(typeof(svg))
    Create_X_Axis_Title(svg, Graph_Container);
    Create_Y_Axis_Title(svg, Margin_Dictionary["Left"], Graph_Container["Height"]);

    //Note Url_Parameters[2] is the item
    Add_Title(svg, Graph_Container["Width"]);

}

export function Create_X_Axis_Title(svg: any, Graph_Container: Record<string, number>): any
{
    console.log(svg)
  //Note Add x-axis title
    svg.append("text")
                // .attr("class", "title")
                .attr("fill", "black")
                .attr("x", Graph_Container["Width"] / 2)
                .attr("y", Graph_Container["Height"] + 45)
                .text("Date"); 
}

export function Create_Y_Axis_Title(svg: any, Left_Margin: number, Graph_Height: number): void
{
    //Note Add y-axis title
    svg.append("text")
    // .attr("class", "title")
    .attr("fill", "black")
    .text("ETH")

    //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
    .attr("transform", `translate(${-(Left_Margin / 2)}, ${(Graph_Height / 2)}) rotate(-90)`); 
} 

export function Render_X_Axis(svg: any, X_Axis: Object, Graph_Height: number): void
{
    //Note Create axes.
    svg.append('g')
    .attr('class', 'x-axis')

    //Note Position x-axis at the bottom of the graph
    .attr("transform", `translate(0, ${Graph_Height})`)
    .call(X_Axis);
}

export function Render_Y_Axis(svg: any, Y_Axis: Object): void
{
    svg.append('g')
    .attr('class', 'y-axis')
    .call(Y_Axis);
}

export function Add_Title(svg: any, Graph_Width: number): void
{
    // //Note Add title to graph
    svg.append("text")
    // .attr("class", "title")
    .attr("x", Graph_Width / 2)
    .attr("y", -15)
    .text(`Tool`);
    
}

//Note The key is a string that holds a dictionary with a "string" as a "key" and the value as a "number"
//Note "[key: string]" means there's are multiple "keys" that are string
type HTML_Container = {
                    [key1: string]: Record<string, number>;
                 };

// type HTML_Container2 = {
//     key: string = Record<string, number>;
// };
// {[x: string]: V}

export function Create_Container(): Record<string, Record<string, number>>
{   
    let SVG_Container: Record<string, number> = Check_Screen_Size()
    let Margin_Dictionary: Record<string, number> = { "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
    let Graph_Container: Record<string, number> = {
                                                    "Width": SVG_Container["Width"] - Margin_Dictionary["Left"] - Margin_Dictionary["Right"],
                                                    "Height": SVG_Container["Height"] - Margin_Dictionary["Top"] - Margin_Dictionary["Bottom"]
                                                }
    return {SVG_Container, Margin_Dictionary, Graph_Container}

} 

export function Create_SVG_Graph(SVG_Container: Record<string, number>, Margin_Dictionary: Record<string, number>): d3.Selection<d3.BaseType, unknown, HTMLElement, any>
{

    return d3.select("svg")
                .attr('width', SVG_Container["Width"])
                .attr('height', SVG_Container["Height"])
                .append('g')
                .attr("transform", `translate(${Margin_Dictionary["Left"]}, ${Margin_Dictionary["Top"]})`);
}

export function Generate_X_Axis(Graph_Width: number): d3.ScaleTime<number, number, never>
{
    return d3.scaleTime()
                //TODO Make beginning date dynamic. "2021-10-08" is when tools started trading. Other items started trading on different days
                .domain([new Date("2021-10-08T00:00"), new Date()])

                //! Times 0.95 to fit as many dates as possible. Hardcoded it
                .range([0, Graph_Width * 0.95]);
}
export function Generate_Y_Axis(Graph_Height: number, Maximum_Plot: number): d3.ScaleLinear<number, number, never>
{
    return d3.scaleLinear()
                .domain([0, Math.ceil(Maximum_Plot + 5)])
                .range([Graph_Height, 0]);
}

export function Create_X_Axis(X_Axis_Generator: any): Object
{
    return d3.axisBottom(X_Axis_Generator)
                .ticks(20)
                //Note Get the "Month-Year"
                .tickFormat(d3.timeFormat('%b-%y'))
}

export function Create_Y_Axis(Y_Axis_Generator: any): Object
{
    return d3.axisLeft(Y_Axis_Generator)
                .ticks(10);
}

export function Create_X_Grid_Lines(X_Axis_Generator: any, Graph_Height: number): Object
{
    return d3.axisBottom(X_Axis_Generator)
                .tickSize(-Graph_Height)
                // .tickFormat('')
                .ticks(20);
}
export function Create_Y_Grid_Lines(Y_Axis_Generator: any): Object
{
    return d3.axisLeft(Y_Axis_Generator)
        //! Harded coding the "tickSize"
                .tickSize(-2050)
                // .tickFormat('')
                .ticks(10);
}

export function Append_X_Grid_Lines(svg: any, X_Grid_Lines: any): void
{
    svg.append('g')
        .attr('class', 'x axis-grid')
        // .attr('transform', 'translate(0,' + Data_Visualization_Container["Graph_Container"]["Height"] + ')')
        .call(X_Grid_Lines);
}

export function Append_Y_Grid_Lines(svg: any, Y_Grid_Lines: any): void
{
    svg.append('g')
    .attr('class', 'y axis-grid')
    .call(Y_Grid_Lines);
}

export function Plot_X_Coordinate(X_Axis_Generator: any, Arrow_X_Values: any, Array_Index: any): any
{
    return X_Axis_Generator(Arrow_X_Values(Array_Index))
}

export function Plot_Y_Coordinate(Y_Axis_Generator: any, Arrow_Y_Values: any, Array_Index: any): any
{
    return Y_Axis_Generator(Arrow_Y_Values(Array_Index))
}

