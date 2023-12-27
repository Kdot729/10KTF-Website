import { useState, useEffect } from "react";
import { Get_Axis_Context } from "./graph_context";
import { useFetch_Array_of_Values } from "./custom_hook";

export let Bar_Data = () =>
{
    let [Data, Set_Data] = useState({});

    useEffect(() => 
    {
        let Get_Data_for_Graph = 
        async () => 
        {
            let { Type, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right } = Get_Axis_Context();

            // //Note The lowest tick value is the last element because the array is descending
            // //Note If value is "falsy" which is when we're still requesting the data then use 0
            let Minimum_Y_Tick_Value = Function_of_Y_Axis.domain().slice(-1)[0] || 0;
        
            let [Stacked_Bar_Data] = useFetch_Array_of_Values("Data to Create Coordinates");
            let [Ordinal_Domain] = useFetch_Array_of_Values("Ordinal Domain");
            let [Ordinal_Range] = useFetch_Array_of_Values("Ordinal Range");
        
            let [X_Axis_Values] = useFetch_Array_of_Values("X Axis");
            let Key_of_X_Axis = Object.keys(X_Axis_Values)[0];
        
            Stacked_Bar_Data = Stacked_Bar_Data.slice(0, 20);
        
            Set_Data({Stacked_Bar_Data, Ordinal_Domain, Ordinal_Range, 
                    Minimum_Y_Tick_Value, Key_of_X_Axis,
                    Type, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right});
        };
        Get_Data_for_Graph();
    }, []);


    return [Data]
};