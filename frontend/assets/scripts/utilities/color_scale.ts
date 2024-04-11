import { interpolatePuBu, scaleOrdinal, scaleSequential } from "d3";
import { Graph_Classification_Alias } from "../type_aliases/categories";
import { ScaleSequential, ScaleOrdinal } from "d3";
import { All_Ordinal_Domain, Sequential_Scale } from "../type_aliases/api/api";
import { Non_Abbreviated_Day_of_Week_Tuple } from "../type_aliases/date";
import { Transaction_Ordinal_Domain } from "../type_aliases/api/stacked_rectangles";

export let Determine_Color_Scale = (Graph_Classification: Graph_Classification_Alias, Ordinal_Domain: All_Ordinal_Domain): ScaleSequential<string, never> | ScaleOrdinal<string, unknown, never> =>
{
    switch (Graph_Classification)
    {
        case "heatmap":
        case "basic":
            return scaleSequential()
            .interpolator(interpolatePuBu)
            .domain(Ordinal_Domain as Sequential_Scale);
        case "volume":
            let Color_Scale = [interpolatePuBu(0.1), interpolatePuBu(0.2), interpolatePuBu(0.3), interpolatePuBu(0.4), interpolatePuBu(0.5), interpolatePuBu(0.6), interpolatePuBu(0.7)];
        
            return scaleOrdinal()
            .domain(Ordinal_Domain as Non_Abbreviated_Day_of_Week_Tuple)
            .range(Color_Scale);
        case "transactions":
            return scaleOrdinal()
            .domain(Ordinal_Domain as Transaction_Ordinal_Domain)
            .range(["#F33434","#16F480"]);
    };
};