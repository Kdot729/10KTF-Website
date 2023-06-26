// import {Page_Container} from "./page_container";
// import { Url } from "./url"
// export class Titles
// {

//     private Margin_Dictionary: Record<string, number>;
//     private Graph_Container: Record<string, number>;
//     private svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;

//     constructor()
//     {
//         let Container = new Page_Container(); 
//         this["Margin_Dictionary"] = Container.Get_Margin_Container
//         this["Graph_Container"] = Container.Get_Graph_Container
//         this["svg"] = Container.Get_svg
//     }

//     public Create_X_Axis_Title(): void
//     {

//     //Note Add x-axis title
//         this["svg"].append("text")
//                     .attr("class", "x-axis-title")
//                     // .attr("fill", "black")
//                     .attr("x", this["Graph_Container"]["Width"] / 2)

//                     //Important "main" branch has "+45" and x axis fits on screen, instead of "-55" . Not sure why layout is different
//                     .attr("y", this["Graph_Container"]["Height"] + 45)
//                     .text("Date"); 
//     }

//     public Create_Y_Axis_Title(): void
//     {
//         //Note Add y-axis title
//         this["svg"].append("text")
//                     .attr("class", "y-axis-title")
//                     // .attr("fill", "black")
//                     .text("ETH")

//                     //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
//                     .attr("transform", `translate(${-(this["Margin_Dictionary"]["Left"] / 2)}, ${(this["Graph_Container"]["Height"] / 2)}) rotate(-90)`); 
//     } 

//     public Create_Graph_Title(): void
//     {
//         //Note "charAt(0).toUpperCase()" capitalizes the first letter
//         //Note "slice(1)" takes the rest of the word after the first letter
//         let Graph_Title = Url["Stockroom_Item"].charAt(0).toUpperCase() + Url["Stockroom_Item"].slice(1)

//         //Note Add title to graph
//         this["svg"].append("text")
//                     .attr("class", "graph-title")
//                     .attr("x", this["Graph_Container"]["Width"] / 2)
//                     .attr("y", -15)
//                     .text(Graph_Title); 
//     }
// }