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
    
    constructor(Graph_Name: string, Graph_Specificity: string, Stockroom_Item: string) 
    {

        // Note 4th index is the graph specificity
        this.Graph_Name = Graph_Name;

        //Note 5th index is the graph specificity
        this.Graph_Specificity = Graph_Specificity;

        //Note 6th index is the stockroom item
        this.Stockroom_Item = Stockroom_Item;

        this.Data = this.Get_Data_from_Script_Tag;

    }
    
    Determine_Graph()
    {
        switch (this.Graph_Specificity) 
        {
            case "basic":
                Create_Basic_Scatter(this.Data);
                break;
            case "volume":
                Create_Volume_Bar_Graph();
                break;

        }
    }
    
    // Split_Url(): string[]
    // {
    //     let String_Url = window.location.href;
    //     return String_Url.split("/");
    // }



    get Get_Data_from_Script_Tag(): Basic_Scatter[]
    {

    //Note "JSON.parse" will convert it to an array. Each index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

    // abstract Create_Graph(): void;

}