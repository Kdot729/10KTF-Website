// import {Data_Format_of_Basic_Scatter} from "../../../type_casting/interface"
// import {X_Axis_of_Basic_Scatter} from "./x_axis"
// import {Y_Axis_of_Basic_Scatter} from "./y_axis"
// // import {Page_Container} from "../../page_container"
// import * as d3 from 'd3';
// import {Coordinates} from "../../superclass/coordinates"
// import {Graph_Data_of_Basic_Scatter} from "./graph_data"

// export class Coordinates_of_Basic_Scatter extends Coordinates
// {

//     private X_Axis_Keep_to_Loop: string;
//     private X_Axis_Generator: d3.ScaleTime<number, number, never>;

//     private Y_Axis_Keep_to_Loop: string;
//     private Y_Axis_Generator: d3.ScaleLinear<number, number, never>;

//     constructor()
//     {
//         super();
//         let Data_Object = new Graph_Data_of_Basic_Scatter();

//         let X_Axis_Object =  new X_Axis_of_Basic_Scatter()
//         this["X_Axis_Keep_to_Loop"] = Data_Object.Get_Key_to_Loop_X_Axis;;
//         this["X_Axis_Generator"] = X_Axis_Object.Get_Axis_Generator as d3.ScaleTime<number, number, never>;

//         let Y_Axis_Object = new Y_Axis_of_Basic_Scatter();
//         this["Y_Axis_Keep_to_Loop"] = Data_Object.Get_Key_to_Loop_Y_Axis;
//         this["Y_Axis_Generator"] = Y_Axis_Object.Get_Axis_Generator as d3.ScaleLinear<number, number, never>;
        
//     }

//     Create_X_Coordinates(Array_Index: Data_Format_of_Basic_Scatter): number
//     {
//         let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): Date => new Date(Array_Index[this["X_Axis_Keep_to_Loop"]])

//         return this["X_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));
//     }

//     Create_Y_Coordinates(Array_Index: Data_Format_of_Basic_Scatter): number
//     {
//         let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): number => Array_Index[this["Y_Axis_Keep_to_Loop"]] as number;

//         return this["Y_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));

//     }   



//     Plot_Coordinates(): void
//     {

//         // let svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any> = new Page_Container().Get_svg;
//         let Basic_Scatter_Data = Graph_Data_of_Basic_Scatter.Get_Data_from_Script_Tag as unknown as Data_Format_of_Basic_Scatter[];

//         let Arrow_Function_Plotting_X = (Array_Index: Data_Format_of_Basic_Scatter) => 
//                                                                                 {

//                                                                                     return this.Create_X_Coordinates(Array_Index)
//                                                                                 }

//         let Arrow_Function_Plotting_Y = (Array_Index: Data_Format_of_Basic_Scatter) => {
//                                                                                     return this.Create_Y_Coordinates(Array_Index)
//                                                                                 }
                                    
//         // let Circle_Selection = svg.selectAll("circle")
//         //     .data(Basic_Scatter_Data)
//         //     .enter()

//         // Circle_Selection
//         //     .append("circle")
//         //     .attr("cx", Arrow_Function_Plotting_X)
//         //     .attr("cy", Arrow_Function_Plotting_Y)
//         //     .style("fill", "blue")

//         //     //Note Determine size of circle
//         //     .attr("r", 5);
//     }
// }