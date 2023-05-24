import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
import * as generic_functions from "../generic/generic_functions";
import { Check_Screen_Size } from "../sidebar/screen";
import * as $ from "jquery";
import * as d3 from 'd3';

export abstract class Base_Graph implements interface_casting.Axis_Interface
{
    //Note "readonly" means you can't change the variable outside of the constructor
    readonly Graph_Name: string;
    readonly Graph_Specificity: string;
    readonly Stockroom_Item: string;
    readonly Data: type_casting.Graph_Speficity[];

    //Note "protected" means all subclasses can access the variable
    protected Index_X_Axis: string;
    protected Index_Y_Axis: string;
    protected Number_of_Ticks_X: number;
    protected SVG_Container: Record<string, number>;
    protected Margin_Dictionary: Record<string, number>;
    protected Graph_Container: Record<string, number>;
    protected svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;
    protected Maximum_Value: number;
    protected X_Axis_Generator: type_casting.Return_Type_of_X_Axis;
    protected Y_Axis_Generator: type_casting.Return_Type_of_Y_Axis;
    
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

    //Note "JSON.parse" will convert it to an array. Each array index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

//Organization Graph Title--------------------------------
    Create_X_Axis_Title(): void
    {

    //Note Add x-axis title
        this["svg"].append("text")
                    // .attr("class", "title")
                    .attr("fill", "black")
                    .attr("x", this.Graph_Container["Width"] / 2)
                    .attr("y", this.Graph_Container["Height"] + 45)
                    .text("Date"); 
    }

    Create_Y_Axis_Title(): void
    {
        //Note Add y-axis title
        this["svg"].append("text")
                    // .attr("class", "title")
                    .attr("fill", "black")
                    .text("ETH")

                    //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
                    .attr("transform", `translate(${-(this["Margin_Dictionary"]["Left"] / 2)}, ${(this["Graph_Container"]["Height"] / 2)}) rotate(-90)`); 
    } 

    Add_Title(): void
    {
        //Note "charAt(0).toUpperCase()" capitalizes the first letter
        //Note "slice(1)" takes the rest of the word after the first letter
        let title = this.Stockroom_Item.charAt(0).toUpperCase() + this.Stockroom_Item.slice(1)

        // //Note Add title to graph
        this["svg"].append("text")
                    // .attr("class", "title")
                    .attr("x", this["Graph_Container"]["Width"] / 2)
                    .attr("y", -15)
                    .text(title); 
    }

    Create_Graph_Titles(): void
    {
        // console.log(typeof(svg))
        this.Create_X_Axis_Title();
        this.Create_Y_Axis_Title();

        //Note Url_Parameters[2] is the item
        this.Add_Title();

    }
//Organization Graph Title--------------------------------

    Retrieve_Maximum_Value(): void
    {
        this["Maximum_Value"] = d3.max(this["Data"].map(
                                    (row: type_casting.Y_Axis_is_Number): number => 
                                    {
                                        return row[this["Index_Y_Axis"]] as number
                                    }
                                    ))
    }

    Render_X_Axis(X_Axis: d3.Axis<d3.AxisDomain>): void
    {
        //Note Create axes.
        this["svg"].append('g')
                    .attr('class', 'x-axis')

                    //Note Position x-axis at the bottom of the graph
                    .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                    .call(X_Axis);
    }

    Render_Y_Axis(Y_Axis: d3.Axis<d3.AxisDomain>): void
    {
        this["svg"].append('g')
                    .attr('class', 'y-axis')
                    .call(Y_Axis);
    }

    Create_All_Containers(): void
    {   
        this.SVG_Container = Check_Screen_Size()
        this.Margin_Dictionary = { "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
        this.Graph_Container = {
                                    "Width": this.SVG_Container["Width"] - this.Margin_Dictionary["Left"] - this.Margin_Dictionary["Right"],
                                    "Height": this.SVG_Container["Height"] - this.Margin_Dictionary["Top"] - this.Margin_Dictionary["Bottom"]
                                }


    } 

    Create_SVG_Graph(): void
    {

        this.svg = d3.select("svg")
                    .attr('width', this["SVG_Container"]["Width"])
                    .attr('height', this["SVG_Container"]["Height"])
                    .append('g')
                    .attr("transform", `translate(${this["Margin_Dictionary"]["Left"]}, ${this["Margin_Dictionary"]["Top"]})`);
    }

    abstract Create_X_Axis(X_Axis_Generator: type_casting.Type_of_X_Axis): d3.Axis<d3.AxisDomain>

    abstract Create_Y_Axis(Y_Axis_Generator: d3.ScaleLinear<number, number, never>): d3.Axis<d3.AxisDomain>
    
    abstract Generate_X_Axis(): type_casting.Return_Type_of_X_Axis

    abstract Generate_Y_Axis(Maximum_Value: number): type_casting.Return_Type_of_Y_Axis

    Create_X_Grid_Lines(X_Axis_Generator: d3.ScaleTime<number, number, never>): d3.Axis<d3.AxisDomain>
    {

        return d3.axisBottom(X_Axis_Generator)
                    .tickSize(-this["Graph_Container"]["Height"])
                    // .tickFormat('')
                    .ticks(this["Number_of_Ticks_X"]);
    }

    Create_Y_Grid_Lines(Y_Axis_Generator: d3.ScaleLinear<number, number, never>): d3.Axis<d3.AxisDomain>
    {
        console.log(this["Stockroom_Item"])
        return d3.axisLeft(Y_Axis_Generator)
                    //Important Harded coding the "tickSize"
                    .tickSize(-2050)
                    // .tickFormat('')
                    .ticks(10);
    }

    Append_X_Grid_Lines(X_Grid_Lines: d3.Axis<d3.AxisDomain>): void
    {
        this["svg"].append('g')
                    .attr('class', 'x axis-grid')
                    // .attr('transform', 'translate(0,' + Data_Visualization_Container["Graph_Container"]["Height"] + ')')
                    .call(X_Grid_Lines);
    }

    Append_Y_Grid_Lines(Y_Grid_Lines: d3.Axis<d3.AxisDomain>): void
    {
        this["svg"].append('g')
                    .attr('class', 'y axis-grid')
                    .call(Y_Grid_Lines);
    }

    //Important "Check_for_Colors" is empty because not every graph needs it, but it's getting called for every graph
    Check_for_Colors(){}


}