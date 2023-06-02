import {X_Axis_of_Basic_Scatter, X_Axis_of_Monthly_Volume_Bar} from "../classes/axis/x_axis"
import {Y_Axis_of_Basic_Scatter, Y_Axis_of_Monthly_Volume_Bar} from "../classes/axis/y_axis"
import {Basic_Scatter_Coordinates, Monthly_Volume_Bar_Coordinates} from "../classes/coordinates"
export class Graph_Builder
{


    constructor(Graph_Object: any)
    {



        // `${Graph_Object["X_Axis_Object"].Generate_Values_for_X_Axis()}`;
        // `${Graph_Object["X_Axis_Object"].Generate_X_Axis()}`;
        // `${Graph_Object["X_Axis_Object"].Render_X_Axis()}`;


        // `${Graph_Object["Y_Axis_Object"].Generate_Values_for_Y_Axis()}`;
        // `${Graph_Object["Y_Axis_Object"].Generate_Y_Axis()}`;
        // `${Graph_Object["Y_Axis_Object"].Render_Y_Axis()}`;


        `${Graph_Object["Coordinates"].Plot_Coordinates()}`;

    }
}

export class Basic_Scatter_Graph
{

    Coordinates: any;
    X_Axis_Object: any;
    Y_Axis_Object: any;
    constructor()
    {

        this["Coordinates"] = new Basic_Scatter_Coordinates();


    }
}

export class Montly_Volume_Bar_Graph
{
    Coordinates: any;

    constructor()
    {
        this["Coordinates"] = new Monthly_Volume_Bar_Coordinates();

    }

}