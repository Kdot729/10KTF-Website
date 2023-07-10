// import {Data_Format_of_Heatmap} from "../../../type_casting/interface"
// import {RGB_Color} from "../../../type_casting/type"
// import {X_Axis_of_Heatmap} from "./x_axis"
// import {Y_Axis_of_Heatmap} from "./y_axis"
// // import {Page_Container} from "../../page_container"
// import {Color_Legend_of_Heatmap} from "./color_legend"
// import * as d3 from 'd3';
// import {Coordinates} from "../../superclass/coordinates"
// import {Graph_Data_of_Heatmap} from "../heatmap/graph_data"

// export class Coordinates_of_Heatmap extends Coordinates
// {
//     constructor()
//     {
//         super();
//     }

//     Plot_Coordinates(): void
//     {
//         let X_Axis_Object = new X_Axis_of_Heatmap();
//         let X_Axis_Generator = X_Axis_Object.Get_Axis_Generator as d3.ScaleBand<string>;

//         let Y_Axis_Object = new Y_Axis_of_Heatmap();
//         let Y_Axis_Generator = Y_Axis_Object.Get_Axis_Generator as d3.ScaleBand<string>;

//         // let svg = new Page_Container().Get_svg;

//         let Color_Object = new Color_Legend_of_Heatmap();

//         let Color_Palette = Color_Object.Get_Color_Palette as d3.ScaleLinear<number, number, never>;

//         let data = Graph_Data_of_Heatmap.Get_Data_from_Script_Tag as unknown as Data_Format_of_Heatmap[]

//         let Arrow_Function_for_Heatmap_Data = (data: Data_Format_of_Heatmap):string => 
//                                                     {
//                                                         return `${data["Month Year"]}: ${data["Weekday"]}`                         
//                                                     }

//         let Arrow_Function_for_X_Coordinates = (data: Data_Format_of_Heatmap):number => 
//                                                     {
//                                                         return X_Axis_Generator(data["Month Year"])
//                                                     }

//         let Arrow_Function_for_Y_Coordinates = (data: Data_Format_of_Heatmap):number  => 
//                                                     {
//                                                         return Y_Axis_Generator(data["Weekday"])
//                                                     }

//         let Arrow_Function_for_Fill = (data: Data_Format_of_Heatmap): RGB_Color => 
//                                                     {
//                                                         return Color_Palette(data["ETH"]) as unknown as RGB_Color
//                                                     } 

//         // let Group_Element = svg.append("g")
//         //     .selectAll("g")
//         //     .data(data, Arrow_Function_for_Heatmap_Data)
//         //     .enter()

//         // Group_Element
//         //     .append("rect")
//         //     .attr("x", Arrow_Function_for_X_Coordinates)
//         //     .attr("y", Arrow_Function_for_Y_Coordinates)
//         //     .attr("width", X_Axis_Generator.bandwidth())
//         //     .attr("height", Y_Axis_Generator.bandwidth())
//         //     .style("fill", Arrow_Function_for_Fill)
//     }
// }