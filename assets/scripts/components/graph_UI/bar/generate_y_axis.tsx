import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { scaleLinear, ScaleLinear } from "d3";
import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";

function Determine_Variable_to_Index_for_Y_Axis_and_Get_Upper_Bound()
{
    let Type = Returning_Graph_Type_From_useParams();
    
    if (Type == "volume")
    {
        return { Upper_Bound_of_Range: innerHeight - 95 };
    }
    else if (Type == "transactions")
    {
        return { Upper_Bound_of_Range: innerHeight - 125 };
    };
};

export function Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type: string): number
{
    switch (Type)
    {
        case "volume":
            return 0;
        case "transactions":
            return 5;
    };

};

export function Generate_Function_of_Y_Axis_for_Bar(): ScaleLinear<number, number, never>
{

    let Y_Axis_Info = Determine_Variable_to_Index_for_Y_Axis_and_Get_Upper_Bound();

    let [Array_of_Values] = useFetch_Array_of_Values("Y Axis");
    Array_of_Values = Determine_if_Data_Needs_to_be_Sliced(Array_of_Values["ETH"]);
    console.log("🚀 ~ file: generate_y_axis.tsx:38 ~ Array_of_Values:", Array_of_Values);

    return scaleLinear()

            //Note Added an array with 0 for when we're still waiting for the data
            .domain(Array_of_Values ?? [0])
            .range([Y_Axis_Info.Upper_Bound_of_Range, 0])
            .nice();


};
