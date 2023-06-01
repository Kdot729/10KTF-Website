import {Basic_Scatter_X_Axis, Monthly_Volume_Bar_X_Axis} from "../classes/axis/x_axis"
import {Basic_Scatter_Y_Axis, Monthly_Volume_Bar_Y_Axis} from "../classes/axis/y_axis"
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

export class Basic_Scatter
{
    X_Axis_Object: any;
    Y_Axis_Object: any;
    Coordinates: any;

    constructor()
    {
        this["X_Axis_Object"] = new Basic_Scatter_X_Axis();
        this["Y_Axis_Object"] = new Basic_Scatter_Y_Axis();
        this["Coordinates"] = new Basic_Scatter_Coordinates();


    }
}

export class Montly_Volume_Bar
{
    X_Object: any;
    Y_Object: any;
    Coordinates: any;

    constructor()
    {
        this["X_Object"] = new Monthly_Volume_Bar_X_Axis();
        this["Y_Object"] = new Monthly_Volume_Bar_Y_Axis();
        this["Coordinates"] = new Monthly_Volume_Bar_Coordinates();

    }

}