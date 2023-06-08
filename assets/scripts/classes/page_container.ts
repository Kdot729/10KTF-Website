import {Check_Screen_Size} from "../sidebar/screen";
import * as d3 from 'd3';
import {Sidebar_Dimensions} from "../sidebar/testing_screen"
export class Page_Container
{
    public static Margin_Dictionary: Record<string, number> = Page_Container.Create_Margin_Container();;

    private readonly SVG_Container: Record<string, number>;

    public readonly Graph_Container: Record<string, number>;
    public readonly svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;
    
    private static Create_Margin_Container(): Record<string, number>
    {
        return { "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
    }

    constructor()
    {
        this["SVG_Container"] = this.Create_SVG_Container();
        this["Graph_Container"] = this.Create_Graph_Container();
        this["svg"] = this.Create_SVG_Graph_Container();
    }


    private Create_SVG_Container(): Record<string, number>
    {
        let Sidebar = Sidebar_Dimensions.Determine_Sidbar();
        // console.table(Sidebar.Get_New_Sidebar_Dimensions);
        // console.table(Check_Screen_Size());
        console.table(Sidebar)
        // return Check_Screen_Size();
        return Sidebar.Get_New_Sidebar_Dimensions
    }

    private Create_Graph_Container(): Record<string, number>
    {
        let Subtracted_Horizontal_Margin: number = Page_Container["Margin_Dictionary"]["Left"] - Page_Container["Margin_Dictionary"]["Right"]
        let Added_Vertical_Margin: number = Page_Container["Margin_Dictionary"]["Top"] + Page_Container["Margin_Dictionary"]["Bottom"]
        
        let Graph_Width: number = this["SVG_Container"]["Width"] - Subtracted_Horizontal_Margin
        let Graph_Height: number = this["SVG_Container"]["Height"] - Added_Vertical_Margin

        return {
            "Width": Graph_Width,
            "Height": Graph_Height
                }
    }

    private Create_SVG_Graph_Container(): d3.Selection<d3.BaseType, unknown, HTMLElement, any>
    {

        return d3.select("svg")
                    .attr('width', this["SVG_Container"]["Width"])
                    .attr('height', this["SVG_Container"]["Height"])
                    .append('g')
                    .attr("transform", `translate(${Page_Container["Margin_Dictionary"]["Left"]}, ${Page_Container["Margin_Dictionary"]["Top"]})`);
    }

    static get Get_Margin_Container()
    {
        return Page_Container["Margin_Dictionary"]
    }

    get Get_Graph_Container()
    {
        return this["Graph_Container"]
    }

    get Get_svg()
    {
        return this["svg"]
    }
}