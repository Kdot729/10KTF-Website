import { Check_Screen_Size } from "../sidebar/screen";
import * as d3 from 'd3';
export class Page_Container
{
    public static readonly Margin_Dictionary = Page_Container.Create_Margin_Container();
    public static readonly SVG_Container = Page_Container.Create_SVG_Container();
    public static readonly Graph_Container = Page_Container.Create_Graph_Container();
    public static readonly svg = Page_Container.Create_SVG_Graph();
    
    static Create_Margin_Container(): Record<string, number>
    {
        return { "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
    }

    static Create_SVG_Container(): Record<string, number>
    {
        return Check_Screen_Size()
    }

    static Create_Graph_Container(): Record<string, number>
    {
        let Subtracted_Horizontal_Margin = Page_Container["Margin_Dictionary"]["Left"] - Page_Container["Margin_Dictionary"]["Right"]
        let Subtracted_Vertical_Margin = Page_Container["Margin_Dictionary"]["Top"] - Page_Container["Margin_Dictionary"]["Bottom"]
        
        return {
            "Width": Page_Container["SVG_Container"]["Width"] - Subtracted_Horizontal_Margin,
            "Height": Page_Container["SVG_Container"]["Height"] - Subtracted_Vertical_Margin
        }
    }

    static Create_SVG_Graph(): d3.Selection<d3.BaseType, unknown, HTMLElement, any>
    {

        return d3.select("svg")
                    .attr('width', Page_Container["SVG_Container"]["Width"])
                    .attr('height', Page_Container["SVG_Container"]["Height"])
                    .append('g')
                    .attr("transform", `translate(${Page_Container["Margin_Dictionary"]["Left"]}, ${Page_Container["Margin_Dictionary"]["Top"]})`);
    }
}