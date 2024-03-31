import { ScaleBand, scaleBand, ScaleTime, scaleTime } from "d3";
import { Graph_Classification_Alias } from "../../type_aliases/graph/categories";
import { Determine_Width_of_SVG_Accounting_for_Sidebar } from "../../components/graph_UI/ulitily";
import { Get_Axis_Key_and_Values } from "../../components/graph_UI/axis/axis";

export let Generate_Scale_Band_X_Axis = (Graph_Classification: Graph_Classification_Alias): ScaleBand<string> =>
{
    let Upper_Bound_of_Range = Determine_Width_of_SVG_Accounting_for_Sidebar();
    let { Axis_Values } = Get_Axis_Key_and_Values("X Axis");

    let Scale_Band = scaleBand()
                    .domain(Axis_Values ?? [0])
                    .range([0, Upper_Bound_of_Range])
                    .paddingInner(0.01);
    switch (Graph_Classification)
    {
        case "transactions":
        case "volume":
            return Scale_Band
                    .paddingInner(0.03)
                    .align(0.5);
    };

    return Scale_Band;
};    

export let Generate_Scale_Time_X_Axis = (): ScaleTime<number, number, never> => 
{
    return scaleTime()
            .domain([new Date("2021-10-08T00:00"), new Date()])
            .range([0, Determine_Width_of_SVG_Accounting_for_Sidebar()])
};