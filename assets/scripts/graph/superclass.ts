import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
import * as generic_functions from "../generic/generic_functions";
import { Check_Screen_Size } from "../sidebar/screen";
import * as $ from "jquery";
import * as d3 from 'd3';

export abstract class Base_Graph
{
    //Note "readonly" means you can't change the variable outside of the constructor
    readonly Graph_Name: string;
    readonly Graph_Specificity: string;
    readonly Stockroom_Item: string;
    readonly Data: type_casting.Graph_Speficity[];
    
    constructor() 
    {

        let Parameters_of_Url = generic_functions.Split_Url()
        // Note 4th index is the graph specificity
        this.Graph_Name = Parameters_of_Url[4];

        //Note 5th index is the graph specificity
        this.Graph_Specificity = Parameters_of_Url[5];

        //Note 6th index is the stockroom item
        this.Stockroom_Item = Parameters_of_Url[6];

        this.Data = this.Get_Data_from_Script_Tag;

    }

    get Get_Data_from_Script_Tag(): type_casting.Graph_Speficity[]
    {

    //Note "JSON.parse" will convert it to an array. Each index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

    abstract Create_Graph(): void;

    Get_Max_Value(Data: type_casting.Graph_Speficity[], Key_for_Max_Number: string): number
    {
        return d3.max(Data.map(
                                (row: type_casting.Y_Axis_is_Number): number => 
                                {
                                    return row[Key_for_Max_Number] as number
                                }
                                ))
    }


    Create_X_Values(Timestamp_Key: string): Function
    {
        return (Array_Index: type_casting.Graph_Speficity): Date => {return new Date(Array_Index[Timestamp_Key])};
    }



    Create_Y_Values(Y_Axis_Key: string): Function
    {
        return (Array_Index: type_casting.Graph_Speficity): number => {return Array_Index[Y_Axis_Key] as number};
    }

    Create_Graph_Titles(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, Graph_Container: Record<string, number>, Margin_Dictionary: Record<string, number>): void
    {
        // console.log(typeof(svg))
        this.Create_X_Axis_Title(svg, Graph_Container);
        this.Create_Y_Axis_Title(svg, Margin_Dictionary["Left"], Graph_Container["Height"]);

        //Note Url_Parameters[2] is the item
        this.Add_Title(svg, Graph_Container["Width"]);

    }

    Create_X_Axis_Title(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, Graph_Container: Record<string, number>): void
    {

    //Note Add x-axis title
        svg.append("text")
                    // .attr("class", "title")
                    .attr("fill", "black")
                    .attr("x", Graph_Container["Width"] / 2)
                    .attr("y", Graph_Container["Height"] + 45)
                    .text("Date"); 
    }

    Create_Y_Axis_Title(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, Left_Margin: number, Graph_Height: number): void
    {
        //Note Add y-axis title
        svg.append("text")
        // .attr("class", "title")
        .attr("fill", "black")
        .text("ETH")

        //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
        .attr("transform", `translate(${-(Left_Margin / 2)}, ${(Graph_Height / 2)}) rotate(-90)`); 
    } 

    Render_X_Axis(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, X_Axis: d3.Axis<d3.AxisDomain>, Graph_Height: number): void
    {
        //Note Create axes.
        svg.append('g')
        .attr('class', 'x-axis')

        //Note Position x-axis at the bottom of the graph
        .attr("transform", `translate(0, ${Graph_Height})`)
        .call(X_Axis);
    }

    Render_Y_Axis(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, Y_Axis: d3.Axis<d3.AxisDomain>): void
    {
        svg.append('g')
        .attr('class', 'y-axis')
        .call(Y_Axis);
    }

    Add_Title(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, Graph_Width: number): void
    {
        // //Note Add title to graph
        svg.append("text")
        // .attr("class", "title")
        .attr("x", Graph_Width / 2)
        .attr("y", -15)
        .text(`Tool`);
        
    }

    Create_Container(): Record<string, Record<string, number>>
    {   
        let SVG_Container: Record<string, number> = Check_Screen_Size()
        let Margin_Dictionary: Record<string, number> = { "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
        let Graph_Container: Record<string, number> = {
                                                        "Width": SVG_Container["Width"] - Margin_Dictionary["Left"] - Margin_Dictionary["Right"],
                                                        "Height": SVG_Container["Height"] - Margin_Dictionary["Top"] - Margin_Dictionary["Bottom"]
                                                    }
        return {SVG_Container, Margin_Dictionary, Graph_Container}

    } 

    Create_SVG_Graph(SVG_Container: Record<string, number>, Margin_Dictionary: Record<string, number>): d3.Selection<d3.BaseType, unknown, HTMLElement, any>
    {

        return d3.select("svg")
                    .attr('width', SVG_Container["Width"])
                    .attr('height', SVG_Container["Height"])
                    .append('g')
                    .attr("transform", `translate(${Margin_Dictionary["Left"]}, ${Margin_Dictionary["Top"]})`);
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

    Create_X_Axis(X_Axis_Generator: d3.ScaleTime<number, number, never>): d3.Axis<d3.AxisDomain>
    {
        return d3.axisBottom(X_Axis_Generator)
                .ticks(20)
                //Note Get the "Month-Year"
                .tickFormat(d3.timeFormat('%b-%y'))

    }

    Create_Y_Axis(Y_Axis_Generator: d3.ScaleLinear<number, number, never>): d3.Axis<d3.AxisDomain>
    {
        return d3.axisLeft(Y_Axis_Generator)
                    .ticks(10);

                    //Important this should remove the y tick line near the number but it's giving an error
                    // .selectAll(".domain, .tickline")
                    // .remove();
    }

    Create_X_Grid_Lines(X_Axis_Generator: d3.ScaleTime<number, number, never>, Graph_Height: number): d3.Axis<d3.AxisDomain>
    {
        return d3.axisBottom(X_Axis_Generator)
                    .tickSize(-Graph_Height)
                    // .tickFormat('')
                    .ticks(20);
    }

    Create_Y_Grid_Lines(Y_Axis_Generator: d3.ScaleLinear<number, number, never>): d3.Axis<d3.AxisDomain>
    {
        return d3.axisLeft(Y_Axis_Generator)
            //! Harded coding the "tickSize"
                    .tickSize(-2050)
                    // .tickFormat('')
                    .ticks(10);
    }

    Append_X_Grid_Lines(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, X_Grid_Lines: d3.Axis<d3.AxisDomain>): void
    {
        svg.append('g')
            .attr('class', 'x axis-grid')
            // .attr('transform', 'translate(0,' + Data_Visualization_Container["Graph_Container"]["Height"] + ')')
            .call(X_Grid_Lines);
    }

    Append_Y_Grid_Lines(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, Y_Grid_Lines: d3.Axis<d3.AxisDomain>): void
    {
        svg.append('g')
        .attr('class', 'y axis-grid')
        .call(Y_Grid_Lines);
    }

    Plot_X_Coordinate(X_Axis_Generator: d3.ScaleTime<number, number, never>, Arrow_X_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        return X_Axis_Generator(Arrow_X_Values(Array_Index))
    }

    Plot_Y_Coordinate(Y_Axis_Generator: d3.ScaleLinear<number, number, never>, Arrow_Y_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        return Y_Axis_Generator(Arrow_Y_Values(Array_Index))
    }

}