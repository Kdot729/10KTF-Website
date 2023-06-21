import {Color_Legend} from "../../superclass/color_legend"
import {Graph_Data_of_Heatmap} from "./graph_data"
import * as d3 from 'd3';

export class Color_Legend_of_Heatmap extends Color_Legend
{
    Color_Palette: any;

    constructor()
    {
        super();
        this.Create_Color_Palette();

    }

    Create_Color_Palette(): void
    {
        this["Color_Palette"] = d3.scaleLinear()
                                .domain([1,100])
                                .range(["#0CF97D" , "#026732"] as any)
        console.log(this["Color_Palette"])
        console.log(this["Color_Palette"].domain())
    }

}