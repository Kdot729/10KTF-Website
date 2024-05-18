import { interpolatePuBu, scaleOrdinal, scaleSequential } from "d3";
import { Lowercased_Graph_Classification } from "../type_aliases/categories";
import { ScaleSequential, ScaleOrdinal } from "d3";
import { All_Ordinal_Domain, Sequential_Scale } from "../type_aliases/api/api";
import { Non_Abbreviated_Day_of_Week_Tuple } from "../type_aliases/date";
import { Transaction_Ordinal_Domain_Tuple } from "../type_aliases/api/stacked_rectangles";

export let Determine_Color_Scale = (Graph_Classification: Lowercased_Graph_Classification, Ordinal_Domain: All_Ordinal_Domain): ScaleSequential<string, never> | ScaleOrdinal<string, unknown, never> =>
{
    switch (Graph_Classification)
    {
        case "heatmap":
        case "basic":
            return scaleSequential()
            .interpolator(interpolatePuBu)
            .domain(Ordinal_Domain as Sequential_Scale);
        case "volume":
            let Color_Scale = ["#b30000", "#7c1158", "#4421af", "#1a53ff", "#0d88e6", "#00b7c7", "#5ad45a"]
    
            return scaleOrdinal()
            .domain(Ordinal_Domain as Non_Abbreviated_Day_of_Week_Tuple)
            .range(Color_Scale);
        case "transactions":
            return scaleOrdinal()
            .domain(Ordinal_Domain as Transaction_Ordinal_Domain_Tuple)
            .range(["#F33434","#16F480"]);
    };
};