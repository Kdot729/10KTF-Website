import { Check_Screen_Size } from "../sidebar/screen";
import * as d3 from 'd3';
export class Page_Container
{
    public static readonly Margin_Dictionary = Page_Container.Create_Margin_Container();
    public static readonly SVG_Container = Page_Container.Create_SVG_Container();
    public static readonly Graph_Container = Page_Container.Create_Graph_Container();


    public static readonly svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;
    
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
        return {
            "Width": this.SVG_Container["Width"] - this.Margin_Dictionary["Left"] - this.Margin_Dictionary["Right"],
            "Height": this.SVG_Container["Height"] - this.Margin_Dictionary["Top"] - this.Margin_Dictionary["Bottom"]
        }
    }

    static Create_SVG_Graph(): void
    {

        this["svg"] = d3.select("svg")
                    .attr('width', this["SVG_Container"]["Width"])
                    .attr('height', this["SVG_Container"]["Height"])
                    .append('g')
                    .attr("transform", `translate(${this["Margin_Dictionary"]["Left"]}, ${this["Margin_Dictionary"]["Top"]})`);
    }
}