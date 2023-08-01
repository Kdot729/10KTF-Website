import { Determine_Width_Accounting_for_Sidebar } from "../helper";
import { useFetch_Array_of_Values, useFetch_Upper_Bound } from "../../../data/custom_hooks/custom_hook";
import { scaleBand, ScaleBand, scaleLinear, ScaleLinear } from "d3";
import { Returning_Graph_Type_From_useParams } from "../helper";

export function Generate_Bar_X_Axis(): ScaleBand<string>
{

    let Upper_Bound_Accounting_for_Sidebar_Width = Determine_Width_Accounting_for_Sidebar();
    let [Array_of_Values] = useFetch_Array_of_Values(Determine_Variable_to_Index_for_X_Axis());

    //TODO Limit the amount of bar so it's now a mess. Testing. Delete later
    Array_of_Values = Array_of_Values.slice(0, 4);

    return scaleBand()
            .domain(Array_of_Values)
            .range([0, Upper_Bound_Accounting_for_Sidebar_Width])
            .paddingInner(0.03)
            .align(0.5);

};


export function Generate_Y_Axis_Bar(Y_Axis_Variable: string, Upper_Bound_of_Range: number): ScaleLinear<number, number, never>
{

    let [max] = useFetch_Upper_Bound(Y_Axis_Variable);
    let Y_Axis_Generator = scaleLinear()
            .domain([0, max])
            .range([Upper_Bound_of_Range, 0])
            .nice();

    return Y_Axis_Generator

}

function Determine_Variable_to_Index_for_X_Axis(): string
{
    let Type = Returning_Graph_Type_From_useParams();
    
    switch (Type)
    {
        case "volume":
            return "Month Year"
        case "transactions":
            return "Address"
    }

}