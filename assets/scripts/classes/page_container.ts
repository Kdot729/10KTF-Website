import {Check_Screen_Size} from "../sidebar/screen";
import * as d3 from 'd3';
export class Page_Container
{
    public static Margin_Dictionary: Record<string, number> = Page_Container.Create_Margin_Container();;

    public readonly SVG_Container: Record<string, number>;

    public readonly Graph_Container: Record<string, number>;
    public readonly svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;
    
    constructor()
    {
   
        this["SVG_Container"] = this.Create_SVG_Container();
        this["Graph_Container"] = this.Create_Graph_Container();
        this["svg"] = this.Create_SVG_Graph();
        // Page_Container.Create_Graph_Container();
        console.log(this["SVG_Container"])
    }
    static Create_Margin_Container(): Record<string, number>
    {
        return { "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
    }

    Create_SVG_Container(): Record<string, number>
    {
        console.log("checking scree",Check_Screen_Size())
        return Check_Screen_Size()
    }

    Create_Graph_Container(): Record<string, number>
    {
        let Subtracted_Horizontal_Margin = Page_Container["Margin_Dictionary"]["Left"] - Page_Container["Margin_Dictionary"]["Right"]
        let Subtracted_Vertical_Margin = Page_Container["Margin_Dictionary"]["Top"] - Page_Container["Margin_Dictionary"]["Bottom"]


        return {
            "Width": this["SVG_Container"]["Width"] - Subtracted_Horizontal_Margin,
            "Height": this["SVG_Container"]["Height"] - Subtracted_Vertical_Margin
        }
    }

    Create_SVG_Graph(): d3.Selection<d3.BaseType, unknown, HTMLElement, any>
    {

        return d3.select("svg")
                    .attr('width', this["SVG_Container"]["Width"])
                    .attr('height', this["SVG_Container"]["Height"])
                    .append('g')
                    .attr("transform", `translate(${Page_Container["Margin_Dictionary"]["Left"]}, ${Page_Container["Margin_Dictionary"]["Top"]})`);
    }
}