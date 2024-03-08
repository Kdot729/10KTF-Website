import { interpolatePuBu, scaleOrdinal, scaleSequential } from "d3";
import { Graph_Classification_Alias } from "../../../type_aliases/graph/categories";

export let Determine_Color_Scale = (Graph_Classification: Graph_Classification_Alias, Ordinal_Domain: any): any =>
{
    switch (Graph_Classification)
    {
        case "heatmap":
        case "basic":
            return scaleSequential()
            .interpolator(interpolatePuBu)
            .domain(Ordinal_Domain);
        case "volume":
            let Color_Scale = [interpolatePuBu(0.1), interpolatePuBu(0.2), interpolatePuBu(0.3), interpolatePuBu(0.4), interpolatePuBu(0.5), interpolatePuBu(0.6), interpolatePuBu(0.7)];
        
            return scaleOrdinal()
            .domain(Ordinal_Domain)
            .range(Color_Scale);
        case "transactions":
            return scaleOrdinal()
            .domain(Ordinal_Domain)
            .range(["#F33434","#16F480"]);
    };
};