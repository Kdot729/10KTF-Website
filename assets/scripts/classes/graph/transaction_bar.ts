import {Graph} from "../../type_casting/graph_interfaces"
import {Coordinates_of_Transactions_Bar} from "../coordinates/subclasses/transactions_bar"
import {X_Axis_of_Transactions_Bar} from "../axis/x_axis/subclasses/transactions_bar"
import {Y_Axis_of_Transactions_Bar} from "../axis/y_axis/subclasses/transactions_bar"

export class Graph_of_Transactions_Bar implements Graph
{
    X_Axis_Class: Record<string, any>;
    Y_Axis_Class: Record<string, any>;
    Coordinates_Class: Record<string, any>;

    constructor()
    {
        this["X_Axis_Class"] = new X_Axis_of_Transactions_Bar();
        this["Y_Axis_Class"] = new Y_Axis_of_Transactions_Bar();
        this["Coordinates_Class"] = new Coordinates_of_Transactions_Bar();

    }
}