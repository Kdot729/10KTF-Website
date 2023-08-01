import { Determine_Width_Accounting_for_Sidebar } from "../helper";
import { useFetch_Array_of_Values, useFetch_Upper_Bound } from "../../../data/custom_hooks/custom_hook";
import { scaleBand, ScaleBand, scaleLinear, ScaleLinear } from "d3";
import { Returning_Graph_Type_From_useParams } from "../helper";

function Determine_Variable_to_Index_for_X_Axis(): string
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

export function Generate_Function_to_Create_X_Axis_for_Bar(): ScaleBand<string>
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


export function Generate_Function_to_Create_Y_Axis_for_Bar(): ScaleLinear<number, number, never>
{

    let Y_Axis_Info = Determine_Variable_to_Index_for_Y_Axis_and_Get_Upper_Bound();
    let [max] = useFetch_Upper_Bound(Y_Axis_Info.Y_Axis_Variable);
    let Y_Axis_Generator = scaleLinear()
            .domain([0, max])
            .range([Y_Axis_Info.Upper_Bound_of_Range, 0])
            .nice();

    return Y_Axis_Generator;

};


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

}

export function Determine_How_Much_to_Subtract_from_Y_Parameter_of_Translate(): number
{
    let Type = Returning_Graph_Type_From_useParams();
    
    switch (Type)
    {
        case "volume":
            return 0;
        case "transactions":
            return 5;
    };

}