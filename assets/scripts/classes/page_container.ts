// import * as d3 from 'd3';
// import {Sidebar_Dimensions} from "../sidebar/screen"
// export class Page_Container
// {
//     private readonly Margin_Dictionary: Record<string, number> = Page_Container.Create_Margin_Container();
//     private readonly SVG_Container: Record<string, number> = this.Create_SVG_Container();
//     private readonly Graph_Container: Record<string, number> = this.Create_Graph_Container();
//     private readonly svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any> = this.Create_SVG_Graph_Container();
    
//     private static Create_Margin_Container(): Record<string, number>
//     {
//         return { "Top": 50, "Right": 0, "Bottom": 50, "Left": 50 };
//     }

//     constructor()
//     {
//     }


//     private Create_SVG_Container(): Record<string, number>
//     {
//         return Sidebar_Dimensions.Determine_Sidbar().Get_New_Sidebar_Dimensions;
//     }

//     private Create_Graph_Container(): Record<string, number>
//     {
//         let Subtracted_Horizontal_Margin: number = this["Margin_Dictionary"]["Left"] - this["Margin_Dictionary"]["Right"]
//         let Added_Vertical_Margin: number = this["Margin_Dictionary"]["Top"] + this["Margin_Dictionary"]["Bottom"]
        
//         let Graph_Width: number = this["SVG_Container"]["Width"] - Subtracted_Horizontal_Margin
//         let Graph_Height: number = this["SVG_Container"]["Height"] - Added_Vertical_Margin

//         return {
//             "Width": Graph_Width,
//             "Height": Graph_Height
//                 }
//     }

//     private Create_SVG_Graph_Container(): d3.Selection<d3.BaseType, unknown, HTMLElement, any>
//     {

//         return d3.select("svg")
//                     .attr('width', this["SVG_Container"]["Width"])
//                     .attr('height', this["SVG_Container"]["Height"])
//                     .append('g')
//                     .attr("transform", `translate(${this["Margin_Dictionary"]["Left"]}, ${this["Margin_Dictionary"]["Top"]})`);
//     }

//     get Get_Margin_Container(): Record<string, number>
//     {
//         return this["Margin_Dictionary"]
//     }

//     get Get_Graph_Container(): Record<string, number>
//     {
//         return this["Graph_Container"]
//     }

//     get Get_svg(): d3.Selection<d3.BaseType, unknown, HTMLElement, any>
//     {
//         return this["svg"]
//     }
// }