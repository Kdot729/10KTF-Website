import {Basic_Scatter_Coordinates} from "../classes/coordinates/subclasses/basic_scatter_coordinates"
import {Monthly_Volume_Bar_Coordinates} from "../classes/coordinates/subclasses/monthly_volume_bar_coordinates"
export class Graph_Builder
{


    constructor(Graph_Object: any)
    {

        `${Graph_Object["Render_Everything"].Plot_Coordinates()}`;

    }
}

export class Basic_Scatter_Graph
{

    Render_Everything: any;

    constructor()
    {

        this["Render_Everything"] = new Basic_Scatter_Coordinates();


    }
}

export class Montly_Volume_Bar_Graph
{
    Render_Everything: any;

    constructor()
    {
        this["Render_Everything"] = new Monthly_Volume_Bar_Coordinates();

    }

}