import {Basic_Scatter_Coordinates} from "../classes/coordinates/subclasses/basic_scatter_coordinates"
import {X_Axis_of_Basic_Scatter} from "../classes/axis/x_axis/subclasses/basic_scatter_x_axis"
import {Y_Axis_of_Monthly_Volume_Bar} from "../classes/axis/y_axis/subclasses/monthly_volume_bar_y_axis"

import {Monthly_Volume_Bar_Coordinates} from "../classes/coordinates/subclasses/monthly_volume_bar_coordinates"
import {X_Axis_of_Monthly_Volume_Bar} from "../classes/axis/x_axis/subclasses/monthly_volume_bar_x_axis"
import {Y_Axis_of_Basic_Scatter} from "../classes/axis/y_axis/subclasses/basic_scatter_y_axis"

import {Transactions_Bar_Coordinates} from "../classes/coordinates/subclasses/transactions_bar_coordinates"
import {X_Axis_of_Transactions_Bar} from "../classes/axis/x_axis/subclasses/transactions_bar_x_axis"
import {Y_Axis_of_Transactions_Bar} from "../classes/axis/y_axis/subclasses/transactions_bar_y_axis"

import {Graph} from "../type_casting/graph_interfaces"
import {Url} from "../classes/url"
export class Graph_Builder
{


    constructor(Graph_Object: any)
    {

        `${Graph_Object["X_Axis_Class"].Render_Axis()}`;
        `${Graph_Object["X_Axis_Class"].Extra_Functions_to_Modify_Axis()}`;

        `${Graph_Object["Y_Axis_Class"].Render_Axis()}`;

        `${Graph_Object["Coordinates_Class"].Plot_Coordinates()}`;

    }

    static Implement_Graph(): any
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
}

export class Basic_Scatter_Graph implements Graph
{
    X_Axis_Class: Record<string, any>;
    Y_Axis_Class: Record<string, any>;
    Coordinates_Class: Record<string, any>;

    constructor()
    {

        this["X_Axis_Class"] = new X_Axis_of_Basic_Scatter();
        this["Y_Axis_Class"] = new Y_Axis_of_Basic_Scatter();
        this["Coordinates_Class"] = new Basic_Scatter_Coordinates();


    }
}

export class Montly_Volume_Bar_Graph implements Graph
{
    X_Axis_Class: Record<string, any>;
    Y_Axis_Class: Record<string, any>;
    Coordinates_Class: Record<string, any>;

    constructor()
    {
        this["X_Axis_Class"] = new X_Axis_of_Monthly_Volume_Bar();
        this["Y_Axis_Class"] = new Y_Axis_of_Monthly_Volume_Bar();
        this["Coordinates_Class"] = new Monthly_Volume_Bar_Coordinates();

    }

}

export class Transactions_Bar_Graph
{
    X_Axis_Class: Record<string, any>;
    Y_Axis_Class: Record<string, any>;
    Coordinates_Class: Record<string, any>;

    constructor()
    {
        this["X_Axis_Class"] = new X_Axis_of_Transactions_Bar();
        this["Y_Axis_Class"] = new Y_Axis_of_Transactions_Bar();
        this["Coordinates_Class"] = new Transactions_Bar_Coordinates();

    }
}