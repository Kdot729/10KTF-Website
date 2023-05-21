import { Basic_Scatter } from "../type_casting/interface";
import { Create_Basic_Scatter } from "../create/scatter";
import { Create_Volume_Bar_Graph } from "../create/bar";
import { Graph_Speficity } from "../type_casting/type";
import * as subclass from "./subclasses";
import * as generic_functions from "../generic/generic_functions";
import * as $ from "jquery";
export abstract class Base_Graph
{
    //Note "readonly" means you can't change the variable outside of the constructor
    readonly Graph_Name: string;
    readonly Graph_Specificity: string;
    readonly Stockroom_Item: string;
    readonly Data: Graph_Speficity[];
    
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

    get Get_Data_from_Script_Tag(): Graph_Speficity[]
    {

    //Note "JSON.parse" will convert it to an array. Each index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

    Create_Graph_Titles(svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>, Graph_Container: Record<string, number>, Margin_Dictionary: Record<string, number>): void
{
    // console.log(typeof(svg))
    Create_X_Axis_Title(svg, Graph_Container);
    Create_Y_Axis_Title(svg, Margin_Dictionary["Left"], Graph_Container["Height"]);

    //Note Url_Parameters[2] is the item
    Add_Title(svg, Graph_Container["Width"]);

}


    abstract Create_Graph(): void;

}