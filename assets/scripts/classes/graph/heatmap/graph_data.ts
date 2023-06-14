import {Graph_Data} from "../../superclass/graph_data"

export class Graph_Data_of_Heatmap extends Graph_Data
{
    private Key_to_Loop_Z_Axis: string;
    private Stored_Z_Values: [];
    
    constructor()
    {
        super();
        this["Key_to_Loop_X_Axis"] = "x"
        this["Key_to_Loop_Y_Axis"] = "y"
        this["Key_to_Loop_Z_Axis"] = "z"

        this["Stored_X_Values"] = this["Data"]["x"].map(
            (Data:any): any => 
            {
                return Data as any
            })
        // this["Stored_Y_Values"] = this.Loop_Through_Values<number>(this["Key_to_Loop_Y_Axis"]);
        // this["Stored_Z_Values"] = this.Loop_Through_Values<number>(this["Key_to_Loop_Z_Axis"]);
        console.log(this["Stored_X_Values"])
        // this.Find_Maximum_Value();
        // console.log(this["Maximum_Value"])
    }

}