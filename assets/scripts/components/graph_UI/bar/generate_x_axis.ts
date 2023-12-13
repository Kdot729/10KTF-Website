import { Determine_Width_Accounting_for_Sidebar } from "../sizing_graph";
import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { scaleBand, ScaleBand } from "d3";
import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";

export function Generate_Function_of_X_Axis_for_Bar(): ScaleBand<string>
{
    let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar();
    let [X_Axis_Values] = useFetch_Array_of_Values("X Axis");

    let Key_of_X_Axis = Object.keys(X_Axis_Values)[0];
    X_Axis_Values = Determine_if_Data_Needs_to_be_Sliced(X_Axis_Values[Key_of_X_Axis]);

    return scaleBand()

            //Note Added an array with 0 for when we're still waiting for the data
            .domain(X_Axis_Values ?? [0])
            .range([0, Upper_Bound_of_Range])
            .paddingInner(0.03)
            .align(0.5);

};


