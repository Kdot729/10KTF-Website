import {Graph_Data} from "../classes/superclass/graph_data"
import {Url} from "../classes/url"
import {Titles} from "../classes/title"
import {Graph_Builder} from "./factory"




function Initialize_Graph(): void
{


    let Testing_Graph = new Titles();
    Testing_Graph.Create_X_Axis_Title();
    Testing_Graph.Create_Y_Axis_Title();
    Testing_Graph.Create_Graph_Title();
    console.table(Graph_Data.Get_Data_from_Script_Tag)


    Graph_Builder.Implement_Graph();



}

export {Initialize_Graph}