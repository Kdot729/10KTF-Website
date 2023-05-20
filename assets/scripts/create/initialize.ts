import {Create_Basic_Scatter} from "./scatter"
import {Create_Volume_Bar_Graph} from "./bar.js"
import { Base_Graph } from "../graph/superclass"
import * as subclass from "../graph/subclasses"
import * as generic_functions from "../generic/generic_functions";

function Initialize_Graph(): void
{

    let graph = Determine_Graph()
    graph.Create_Graph();
}

function Determine_Graph()
{
    //Note 5th index is the graph specificity
    let Graph_Specificity = generic_functions.Split_Url()[5]

    switch (Graph_Specificity) 
    {
        case "basic":
            return new subclass.Basic_Scatter_Class()
        case "volume":
            return new subclass.Volume_Monthly_Class()
    }
}

export {Initialize_Graph}