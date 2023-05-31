// import * as interface_casting from "../type_casting/interface"
// import * as type_casting from "../type_casting/type"
// import {Basic_Scatter_Class} from "../graph/subclasses/scatter/subclasses"
// import {Volume_Monthly_Class} from "../graph/subclasses/bar/subclasses"
// import * as generic_functions from "../generic/generic_functions";
import { Url } from "../classes/url"
import { Page_Container } from "../classes/page_container"
import {Titles} from "../classes/title"

import {Basic_Scatter_X_Axis} from "../classes/axis/x_axis"


function Initialize_Graph(): void
{


    let Testing_Graph = new Titles();
    Testing_Graph.Create_X_Axis_Title();
    Testing_Graph.Create_Y_Axis_Title();
    Testing_Graph.Create_Graph_Title();

    let Scatter = new Basic_Scatter_X_Axis();
    Scatter.Generate_Values_for_X_Axis();
    Scatter.Generate_X_Axis();
    Scatter.Render_X_Axis();
}


export {Initialize_Graph}