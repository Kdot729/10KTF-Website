import { Base_Graph } from "./superclass";
import {Create_Basic_Scatter} from "../create/scatter"
import { Create_Volume_Bar_Graph } from "../create/bar"
import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
export class Basic_Scatter_Class extends Base_Graph
{

    constructor()
    {
        super();
        this.Index_X_Axis = "Date"
        this.Index_Y_Axis = "ETH"
    }

    Plot_X_Coordinate(X_Axis_Generator: d3.ScaleTime<number, number, never>, Arrow_X_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        return X_Axis_Generator(Arrow_X_Values(Array_Index))
    }

    Plot_Y_Coordinate(Y_Axis_Generator: d3.ScaleLinear<number, number, never>, Arrow_Y_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        return Y_Axis_Generator(Arrow_Y_Values(Array_Index))
    }

}

export class Volume_Monthly_Class extends Base_Graph
{

    constructor()
    {
        super();
    }

}
