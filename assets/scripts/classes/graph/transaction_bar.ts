import {Graph} from "../../type_casting/graph_interfaces"
import {Transactions_Bar_Coordinates} from "../../classes/coordinates/subclasses/transactions_bar_coordinates"
import {X_Axis_of_Transactions_Bar} from "../../classes/axis/x_axis/subclasses/transactions_bar_x_axis"
import {Y_Axis_of_Transactions_Bar} from "../../classes/axis/y_axis/subclasses/transactions_bar_y_axis"

export class Transactions_Bar_Graph implements Graph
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