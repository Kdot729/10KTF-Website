import { createSlice } from "@reduxjs/toolkit";
import { Returning_Graph_Type_From_useParams } from "../graph_UI/axis/helper";

let initialState = Determine_Info();

export let Width_Class_Name_Slice = createSlice({
        name: "Change_Width_of_Sidebar",
        initialState,
        reducers: {}

            
        
});

function Determine_Info()
{
    let Type = Returning_Graph_Type_From_useParams();

    if (Type =="transactions")
    {
            return {
        Type: "transactions",
        X_Axis_Variable: "Address",
        Y_Axis_Variable: "Total Transactions",
        }
    }

    // let Specific_Data_for_Volume_Bar = {
    //     Type: "volume",
    //     X_Axis_Variable: "Month Year",
    //     Y_Axis_Variable: "Total Month Sum",
    //     }
}
