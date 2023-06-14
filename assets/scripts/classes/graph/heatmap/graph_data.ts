import {Graph_Data} from "../../superclass/graph_data"

export class Graph_Data_of_Heatmap extends Graph_Data
{
    private Key_to_Loop_Z_Axis: string;
    private Stored_Z_Values: [];
    
    constructor()
    {
        super();
        this["Key_to_Loop_X_Axis"] = "Month Year"
        this["Key_to_Loop_Y_Axis"] = "Weekday Number"
        this["Key_to_Loop_Z_Axis"] = "z"

        this["Stored_X_Values"] = this.Loop_Through_Values<number>(this["Key_to_Loop_X_Axis"])

        let Filtered_X_Array = this["Stored_X_Values"].filter((item: never, index: number) => this["Stored_X_Values"].indexOf(item) === index);

        let Unfiltered_Y_Array =  this.Loop_Through_Values<number>(this["Key_to_Loop_Y_Axis"])

        let Filtered_Y_Array = Unfiltered_Y_Array.filter((item: never, index: number) => Unfiltered_Y_Array.indexOf(item) === index);
        console.log(Filtered_Y_Array)
        console.log(Filtered_X_Array)

    }

}