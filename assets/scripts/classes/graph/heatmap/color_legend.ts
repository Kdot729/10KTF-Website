import {Color_Legend} from "../../superclass/color_legend"
import {Graph_Data_of_Heatmap} from "./graph_data"
import * as d3 from 'd3';

export class Color_Legend_of_Heatmap extends Color_Legend
{
    Color_Palette: any;
    Stacked_Data: any;


    constructor()
    {
        super();
        this.Create_Color_Palette();
        this.Stack_Data();
    }

    Create_Color_Palette(): void
    {
        this["Color_Palette"] = d3.scaleLinear()
                                .domain([1,100])
                                .range(["#0CF97D" , "#026732"] as any)
    }

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    Stack_Data(): void
    {
        let data = Graph_Data_of_Heatmap.Get_Data_from_Script_Tag;

        this["Stacked_Data"] = d3.stack()
                    .keys(this["Color_Palette"].domain())
                    (data);
    }

}