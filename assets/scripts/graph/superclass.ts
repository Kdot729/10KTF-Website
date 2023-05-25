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

    protected X_Axis: d3.Axis<d3.AxisDomain>
    protected Y_Axis: d3.Axis<d3.AxisDomain>

    protected X_Axis_Generator: type_casting.X_Axis_Generator_Type;
    protected Y_Axis_Generator: type_casting.Y_Axis_Generator_Type;

    protected X_Grid_Lines: d3.Axis<d3.AxisDomain>
    protected Y_Grid_Lines: d3.Axis<d3.AxisDomain>
  

    
    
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
                    .attr("x", this["Graph_Container"]["Width"] / 2)
                    .attr("y", this["Graph_Container"]["Height"] + 45)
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
        let title = this["Stockroom_Item"].charAt(0).toUpperCase() + this["Stockroom_Item"].slice(1)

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

    Render_X_Axis(): void
    {
        //Note Create axes.
        this["svg"].append('g')
                    .attr('class', 'x-axis')

                    //Note Position x-axis at the bottom of the graph
                    .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                    .call(this["X_Axis"]);
    }

    Render_Y_Axis(): void
    {
        this["svg"].append('g')
                    .attr('class', 'y-axis')
                    // .attr("transform", `translate(20, 0)`)
                    .call(this["Y_Axis"]);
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

        this["svg"] = d3.select("svg")
                    .attr('width', this["SVG_Container"]["Width"])
                    .attr('height', this["SVG_Container"]["Height"])
                    .append('g')
                    .attr("transform", `translate(${this["Margin_Dictionary"]["Left"]}, ${this["Margin_Dictionary"]["Top"]})`);
    }

    abstract Create_X_Axis(): void

    abstract Create_Y_Axis(): void
    
    abstract Generate_X_Axis(): void

    abstract Generate_Y_Axis(): void

    //Important Need to look at "this["X_Axis_Generator"] as any". Maybe make this a generic function?
    //Note "Create_X_Grid_Lines" is like "Create_X_Axis" function. Use 1 of the functions, not both.
    Create_X_Grid_Lines(): void
    {

        this["X_Grid_Lines"] = d3.axisBottom(this["X_Axis_Generator"] as any)
                    //Note "tickSize" is the "grid lines"
                    .tickSize(-this["Graph_Container"]["Height"])
                    // .tickFormat('')
                    .ticks(this["Number_of_Ticks_X"])
                    .tickFormat(d3.timeFormat('%b-%y'));
    }

    //Note "Create_Y_Grid_Lines" is like "Create_Y_Axis" function. Use 1 of the functions, not both.
    Create_Y_Grid_Lines(): void
    {
        this["Y_Grid_Lines"] = d3.axisLeft(this["Y_Axis_Generator"])
                                //Important Harded coding the "tickSize"
                                //Note "tickSize" is the "grid lines"
                                .tickSize(-2050)
                                // .tickFormat('')
                                .ticks(10);
    }

    //Note "Create_X_Grid_Lines" is like "Create_X_Axis" function. Use 1 of the functions, not both.
    Append_X_Grid_Lines(): void
    {
        this["svg"].append('g')
                    .attr('class', 'x axis-grid')
                    // .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                    .call(this["X_Grid_Lines"]);
    }

    //Note "Append_Y_Grid_Lines" is like "Generate_Y_Axis" function. Use 1 of the functions, not both.
    Append_Y_Grid_Lines(): void
    {
        this["svg"].append('g')
                    .attr('class', 'y axis-grid')
                    .call(this["Y_Grid_Lines"]);
    }

    //Important "Check_for_Colors" is empty because not every graph needs it, but it's getting called for every graph
    Check_for_Colors(){}


}