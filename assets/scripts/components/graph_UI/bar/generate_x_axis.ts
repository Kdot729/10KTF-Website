import { Determine_Width_Accounting_for_Sidebar } from "../sizing_graph";
import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { scaleBand, ScaleBand } from "d3";
import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";

export function Determine_X_Axis_Variable(): string
{
    let Type = Returning_Graph_Type_From_useParams();
    
    switch (Type)
    {
        case "volume":
            return "Month Year";
        case "transactions":
            return "Address";
    };
};

export function Generate_Function_of_X_Axis_for_Bar(): ScaleBand<string>
{

    let Upper_Bound_Accounting_for_Sidebar_Width = Determine_Width_Accounting_for_Sidebar();
    let [Array_of_Values] = useFetch_Array_of_Values(Determine_X_Axis_Variable());

    //TODO Limit the amount of bar so it's now a mess. Testing. Delete later
    Array_of_Values = Determine_if_Data_Needs_to_be_Sliced(Array_of_Values);

    return scaleBand()
            .domain(Array_of_Values)
            .range([0, Upper_Bound_Accounting_for_Sidebar_Width])
            .paddingInner(0.03)
            .align(0.5);

};

function Determine_if_Data_Needs_to_be_Sliced(Array_of_Values: any): any
{
    let Type = Returning_Graph_Type_From_useParams();
    
    switch (Type)
    {
        case "transactions":
            return Array_of_Values.slice(0, 20);
    };
    return Array_of_Values;
};

