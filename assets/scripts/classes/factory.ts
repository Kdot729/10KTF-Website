import {Basic_Scatter_Coordinates} from "../classes/coordinates/subclasses/basic_scatter_coordinates"
import {Monthly_Volume_Bar_Coordinates} from "../classes/coordinates/subclasses/monthly_volume_bar_coordinates"
export class Graph_Builder
{


    constructor(Graph_Object: any)
    {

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