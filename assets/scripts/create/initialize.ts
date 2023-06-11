// import * as interface_casting from "../type_casting/interface"
// import * as type_casting from "../type_casting/type"
// import {Basic_Scatter_Class} from "../graph/subclasses/scatter/subclasses"
// import {Volume_Monthly_Class} from "../graph/subclasses/bar/subclasses"
import {Graph_Data} from "../classes/graph_data/graph_data"
import {Url} from "../classes/url"
import {Titles} from "../classes/title"
import {Graph_Builder, Basic_Scatter_Graph, Montly_Volume_Bar_Graph, Transactions_Bar_Graph} from "../classes/factory"



function Initialize_Graph(): void
{


    let Testing_Graph = new Titles();
    Testing_Graph.Create_X_Axis_Title();
    Testing_Graph.Create_Y_Axis_Title();
    Testing_Graph.Create_Graph_Title();
    console.table(Graph_Data.Get_Data_from_Script_Tag)


    Determine_Graph();



}

function Determine_Graph(): any
{
    if (Url.Get_Graph_Specificity == "basic")
    {
        new Graph_Builder(new Basic_Scatter_Graph());
    }
    else if (Url.Get_Graph_Specificity == "volume")
    {
        new Graph_Builder(new Montly_Volume_Bar_Graph()); 
    }
    else if (Url.Get_Graph_Specificity == "count")
    {
        new Graph_Builder(new Transactions_Bar_Graph()); 
    }


}

export {Initialize_Graph}