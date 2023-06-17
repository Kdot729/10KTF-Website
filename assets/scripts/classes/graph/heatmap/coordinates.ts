import {Data_Format_of_Monthly_Volume} from "../../../type_casting/interface"
import * as type_casting from "../../../type_casting/type"
import {X_Axis_of_Heatmap} from "./x_axis"
import {Y_Axis_of_Heatmap} from "./y_axis"
import {Page_Container} from "../../page_container"
import {Color_Legend_of_Heatmap} from "./color_legend"
import * as d3 from 'd3';
import {Coordinates} from "../../superclass/coordinates"
import {Graph_Data_of_Heatmap} from "../heatmap/graph_data"

export class Coordinates_of_Heatmap extends Coordinates
{
    constructor()
    {
        super();
    }

    Plot_Coordinates(): void
    {
        let X_Axis_Object = new X_Axis_of_Heatmap();
        let X_Axis_Generator = X_Axis_Object.Get_Axis_Generator as d3.ScaleBand<string>;

        let Y_Axis_Object = new Y_Axis_of_Heatmap();
        let Y_Axis_Generator = Y_Axis_Object.Get_Axis_Generator as d3.ScaleBand<string>;

        let svg = new Page_Container().Get_svg;

        let Color_Object = new Color_Legend_of_Heatmap();

        let Color_Palette: any = Color_Object.Get_Color_Palette;


        let data = Graph_Data_of_Heatmap.Get_Data_from_Script_Tag
        console.log(typeof(data[0]["Month Year"]))
        let Arrow_Function_for_Heatmap_Data = (data: any) => {
                                                        console.log(`${data["Month Year"]}: ${data["Weekday Number"]}`)
                                                        return `${data["Month Year"]}: ${data["Weekday Number"]}`
                                                    }
        let Group_Element = svg.append("g")
            .selectAll("g")
            .data(data, Arrow_Function_for_Heatmap_Data)
            .enter()

        Group_Element
            .append("rect")
            .attr("x", (data: any) => {return X_Axis_Generator(data["Month Year"])})
            .attr("y", (data: any) => { return Y_Axis_Generator(data["Weekday Number"])})
            .attr("width", X_Axis_Generator.bandwidth())
            .attr("height", Y_Axis_Generator.bandwidth())
            .style("fill", (data: any) => { return Color_Palette(data["ETH"] as any)} )
    }
}