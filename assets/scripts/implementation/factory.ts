import {Url} from "../classes/url"
import {Graph_of_Basic_Scatter} from "../classes/graph/scatter_basic"
import {Graph_of_Montly_Volume_Bar} from "../classes/graph/montly_volume_bar"
import {Graph_of_Transactions_Bar} from "../classes/graph/transaction_bar"
import {Graph_of_Heatmap} from "../classes/graph/heatmap"
export class Graph_Builder
{


    constructor(Graph_Object: any)
    {

        //Important Uncomment this when testing
        // `${Graph_Object["X_Axis_Class"].Render_Axis()}`;
        // `${Graph_Object["X_Axis_Class"].Extra_Functions_to_Modify_Axis()}`;

        // `${Graph_Object["Y_Axis_Class"].Render_Axis()}`;

        // `${Graph_Object["Coordinates_Class"].Plot_Coordinates()}`;

    }

    static Implement_Graph(): any
{
    if (Url.Get_Graph_Specificity == "basic")
    {
        new Graph_Builder(new Graph_of_Basic_Scatter());
    }
    else if (Url.Get_Graph_Specificity == "volume")
    {
        new Graph_Builder(new Graph_of_Montly_Volume_Bar()); 
    }
    else if (Url.Get_Graph_Specificity == "count")
    {
        new Graph_Builder(new Graph_of_Transactions_Bar()); 
    }
    else if (Url.Get_Graph_Specificity == "heatmap")
    {
        new Graph_Builder(new Graph_of_Heatmap()); 
    }


}
}



