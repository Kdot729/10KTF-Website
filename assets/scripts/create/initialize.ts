// import * as interface_casting from "../type_casting/interface"
// import * as type_casting from "../type_casting/type"
// import {Basic_Scatter_Class} from "../graph/subclasses/scatter/subclasses"
// import {Volume_Monthly_Class} from "../graph/subclasses/bar/subclasses"
// import * as generic_functions from "../generic/generic_functions";
import { Url } from "../classes/url"
import { Page_Container } from "../classes/page_container"
import {Titles} from "../classes/title"


function Initialize_Graph(): void
{


    let Testing_Graph = new Titles()
    Testing_Graph.Create_X_Axis_Title();
    Testing_Graph.Create_Y_Axis_Title();
    Testing_Graph.Create_Graph_Title();
}


export {Initialize_Graph}