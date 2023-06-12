import {Graph} from "../../type_casting/graph_interfaces"
import {Coordinates_of_Basic_Scatter} from "../coordinates/subclasses/basic_scatter"
import {X_Axis_of_Basic_Scatter} from "../axis/x_axis/subclasses/basic_scatter"
import {Y_Axis_of_Basic_Scatter} from "../axis/y_axis/subclasses/basic_scatter"

export class Graph_of_Basic_Scatter implements Graph
{
    X_Axis_Class: Record<string, any>;
    Y_Axis_Class: Record<string, any>;
    Coordinates_Class: Record<string, any>;

    constructor()
    {

        this["X_Axis_Class"] = new X_Axis_of_Basic_Scatter();
        this["Y_Axis_Class"] = new Y_Axis_of_Basic_Scatter();
        this["Coordinates_Class"] = new Coordinates_of_Basic_Scatter();


    }
}