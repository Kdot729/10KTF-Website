import {Graph_Data} from "../../superclass/graph_data"

export class Graph_Data_of_Basic_Scatter extends Graph_Data
{
    constructor()
    {
        super();
        this["Key_to_Loop_X_Axis"] = "Date"
        this["Key_to_Loop_Y_Axis"] = "ETH"

        this["Stored_X_Values"] = this.Loop_Through_Values<string>(this["Key_to_Loop_X_Axis"]);
        this["Stored_Y_Values"] = this.Loop_Through_Values<number>(this["Key_to_Loop_Y_Axis"]);
        this.Find_Maximum_Value();
        console.log(this["Stored_X_Values"])
    }

}