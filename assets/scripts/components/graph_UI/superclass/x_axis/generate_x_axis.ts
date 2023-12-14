import { ScaleBand, scaleBand, scaleLinear, scaleTime } from "d3";
import { useFetch_Array_of_Values } from "../../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../../data/data_functions";
import { Determine_Width_Accounting_for_Sidebar } from "../../sizing_graph";

export let Generate_X_Axis = (Type: string): any=>
{
    let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar();
    let [X_Axis_Values] = useFetch_Array_of_Values("X Axis");

    let Key_of_X_Axis = Object.keys(X_Axis_Values)[0];
    X_Axis_Values = Determine_if_Data_Needs_to_be_Sliced(X_Axis_Values[Key_of_X_Axis]);

    var Scale;
    switch (Type)
    {
        case "volume":
            //Note Added an array with 0 for when we're still waiting for the data
            Scale = scaleBand().domain(X_Axis_Values ?? [0]);
            break;
        case "basic":
            //Important Can pass in new values because it passes a huge x coordinate when we transalte
            // let New_Values = X_Axis_Values ? X_Axis_Values.map((X) => new Date(X)) : [new Date("2021-10-08T00:00"), new Date()]

            Scale = scaleTime().domain([new Date("2021-10-08T00:00"), new Date()])
            break;
    };
    
    return Scale.range([0, Upper_Bound_of_Range]);
};
