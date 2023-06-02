// import * as interface_casting from "../type_casting/interface"
// import * as type_casting from "../type_casting/type"
// import {Basic_Scatter_Class} from "../graph/subclasses/scatter/subclasses"
// import {Volume_Monthly_Class} from "../graph/subclasses/bar/subclasses"
// import * as generic_functions from "../generic/generic_functions";
import { Url } from "../classes/url"
import { Page_Container } from "../classes/page_container"
import {Titles} from "../classes/title"
import {Graph_Builder, Basic_Scatter_Graph, Montly_Volume_Bar_Graph} from "../classes/factory"

import {X_Axis_of_Basic_Scatter} from "../classes/axis/x_axis"


function Initialize_Graph(): void
{


    let Testing_Graph = new Titles();
    Testing_Graph.Create_X_Axis_Title();
    Testing_Graph.Create_Y_Axis_Title();
    Testing_Graph.Create_Graph_Title();

    Determine_Graph();



}

function Determine_Graph(): any
{
    if (Url.Graph_Specificity == "basic")
    {
        new Graph_Builder(new Basic_Scatter_Graph());
    }
    else if (Url.Graph_Specificity == "volume")
    {
        new Graph_Builder(new Montly_Volume_Bar_Graph()); 
    }


}

export {Initialize_Graph}