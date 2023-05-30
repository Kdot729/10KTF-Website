import {Check_Screen_Size} from "../sidebar/screen";
import * as d3 from 'd3';
export class Page_Container
{
    public Margin_Dictionary: Record<string, number>;

    public SVG_Container: Record<string, number>;

    public Graph_Container: Record<string, number>;
    // public static readonly svg = Page_Container.Create_SVG_Graph();
    
    constructor()
    {
        this["Margin_Dictionary"] = this.Create_Margin_Container();
        this["SVG_Container"] = this.Create_SVG_Container();
        this["Graph_Container"] = this.Create_Graph_Container();
        // Page_Container.Create_Graph_Container();
        // console.log(this["SVG_Container"])
    }
    Create_Margin_Container(): Record<string, number>
    {
        return{ "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
    }

    Create_SVG_Container(): Record<string, number>
    {
        
        return Check_Screen_Size()
    }

    Create_Graph_Container(): Record<string, number>
    {
        let Subtracted_Horizontal_Margin = this["Margin_Dictionary"]["Left"] - this["Margin_Dictionary"]["Right"]
        let Subtracted_Vertical_Margin = this["Margin_Dictionary"]["Top"] - this["Margin_Dictionary"]["Bottom"]


        return {
            "Width": this["SVG_Container"]["Width"] - Subtracted_Horizontal_Margin,
            "Height": this["SVG_Container"]["Height"] - Subtracted_Vertical_Margin
        }
    }

    // static Create_SVG_Graph(): d3.Selection<d3.BaseType, unknown, HTMLElement, any>
    // {

    //     return d3.select("svg")
    //                 .attr('width', this["SVG_Container"]["Width"])
    //                 .attr('height', this["SVG_Container"]["Height"])
    //                 .append('g')
    //                 .attr("transform", `translate(${Page_Container["Margin_Dictionary"]["Left"]}, ${Page_Container["Margin_Dictionary"]["Top"]})`);
    // }
}