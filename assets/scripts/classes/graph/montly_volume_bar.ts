import {Graph} from "../../type_casting/graph_interfaces"
import {Monthly_Volume_Bar_Coordinates} from "../../classes/coordinates/subclasses/monthly_volume_bar_coordinates"
import {X_Axis_of_Monthly_Volume_Bar} from "../../classes/axis/x_axis/subclasses/monthly_volume_bar_x_axis"
import {Y_Axis_of_Monthly_Volume_Bar} from "../../classes/axis/y_axis/subclasses/monthly_volume_bar_y_axis"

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