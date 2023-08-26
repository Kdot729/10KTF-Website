import { useFetch_Upper_Bound } from "../../../custom_hooks/custom_hook";
import { scaleLinear, ScaleLinear } from "d3";
import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";

function Determine_Variable_to_Index_for_Y_Axis_and_Get_Upper_Bound()
{
    let Type = Returning_Graph_Type_From_useParams();
    
    if (Type == "volume")
    {
        return {
                    Y_Axis_Variable: "Total Month Sum",
                    Upper_Bound_of_Range: innerHeight - 95
                };
    }
    else if (Type == "transactions")
    {
        return {
            Y_Axis_Variable: "Total Transactions",
            Upper_Bound_of_Range: innerHeight - 125
        };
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
    let [max] = useFetch_Upper_Bound(Y_Axis_Info.Y_Axis_Variable);
    let Y_Axis_Generator = scaleLinear()
            .domain([0, max])
            .range([Y_Axis_Info.Upper_Bound_of_Range, 0])
            .nice();

    return Y_Axis_Generator;

};