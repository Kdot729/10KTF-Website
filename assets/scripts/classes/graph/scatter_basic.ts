import {Graph} from "../../type_casting/graph_interfaces"
import {Basic_Scatter_Coordinates} from "../../classes/coordinates/subclasses/basic_scatter_coordinates"
import {X_Axis_of_Basic_Scatter} from "../../classes/axis/x_axis/subclasses/basic_scatter_x_axis"
import {Y_Axis_of_Basic_Scatter} from "../../classes/axis/y_axis/subclasses/basic_scatter_y_axis"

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