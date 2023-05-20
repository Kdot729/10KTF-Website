import { Basic_Scatter } from "../type_casting/interface";
import { Create_Basic_Scatter } from "../create/scatter";
import { Create_Volume_Bar_Graph } from "../create/bar.js";
import { Graph_Speficity } from "../type_casting/type";
import * as subclass from "./subclasses";
import * as $ from "jquery";
export class Base_Graph
{
    //Note "readonly" means you can't change the variable outside of the constructor
    readonly Graph_Name: string;
    readonly Graph_Specificity: string;
    readonly Stockroom_Item: string;
    readonly Data: Graph_Speficity[];
    
    constructor() 
    {

        let Parameters_of_Url = this.Split_Url()
        // Note 4th index is the graph specificity
        this.Graph_Name = Parameters_of_Url[4];

        //Note 5th index is the graph specificity
        this.Graph_Specificity = Parameters_of_Url[5];

        //Note 6th index is the stockroom item
        this.Stockroom_Item = Parameters_of_Url[6];

        this.Data = this.Get_Data_from_Script_Tag;

    }
    
    // static Determine_Graph(Graph_Specificity: string)
    // {
    //     console.log("in Determine")
    //     switch (Graph_Specificity) 
    //     {
    //         case "basic":
    //             console.log('ok')
    //             let scatter = new subclass.Basic_Scatter_Class()
    //             return scatter
    //             // return new subclass.Basic_Scatter()
    //             break;
    //             // return new subclass.Basic_Scatter()
    //         // case "volume":
    //         //     Create_Volume_Bar_Graph();
    //         //     break;

    //     }
    // }
    
    Split_Url(): string[]
    {
        let String_Url = window.location.href;
        return String_Url.split("/");
    }



    get Get_Data_from_Script_Tag(): Graph_Speficity[]
    {

    //Note "JSON.parse" will convert it to an array. Each index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

    // abstract Create_Graph(): void;

}