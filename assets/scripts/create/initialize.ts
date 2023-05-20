import {Create_Basic_Scatter} from "./scatter"
import {Create_Volume_Bar_Graph} from "./bar.js"
import { Base_Graph } from "../graph/superclass"

function Initialize_Graph(): void
{
    console.log("in Initialize_Graph")

    let Parameters_of_Url = Split_Url()
    // Note 4th index is the graph specificity
    let Graph_Name = Parameters_of_Url[4];

    //Note 5th index is the graph specificity
    let Graph_Specificity = Parameters_of_Url[5];

    //Note 6th index is the stockroom item
    let Stockroom_Item = Parameters_of_Url[6];


    new Base_Graph(Graph_Name, Graph_Specificity, Stockroom_Item).Determine_Graph()
  
}

function Split_Url(): string[]
{
    let String_Url = window.location.href;
    return String_Url.split("/");
}



export {Initialize_Graph}