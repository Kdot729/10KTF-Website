import {Create_Basic_Scatter} from "./scatter"
import {Create_Volume_Bar_Graph} from "./bar.js"
import { Base_Graph } from "../graph/superclass"
import * as subclass from "../graph/subclasses"

function Initialize_Graph(): void
{


    let Parameters_of_Url = Split_Url()
    // // Note 4th index is the graph specificity
    // let Graph_Name = Parameters_of_Url[4];

    //Note 5th index is the graph specificity
    let Graph_Specificity = Parameters_of_Url[5];

    // //Note 6th index is the stockroom item
    // let Stockroom_Item = Parameters_of_Url[6];


    Determine_Graph(Graph_Specificity).Create_Graph();

  
}

function Split_Url(): string[]
{
    let String_Url = window.location.href;
    return String_Url.split("/");
}

function Determine_Graph(Graph_Specificity: string)
{
    switch (Graph_Specificity) 
    {
        case "basic":
            let scatter = new subclass.Basic_Scatter_Class()
            return scatter
            // return new subclass.Basic_Scatter()
            break;
            // return new subclass.Basic_Scatter()
        // case "volume":
        //     Create_Volume_Bar_Graph();
        //     break;

    }
}

export {Initialize_Graph}