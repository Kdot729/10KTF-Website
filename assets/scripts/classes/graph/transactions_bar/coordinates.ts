// import * as type_casting from "../../../type_casting/type"
// import {X_Axis_of_Transactions_Bar} from "./x_axis"
// import {Y_Axis_of_Transactions_Bar} from "./y_axis"
// // import {Page_Container} from "../../page_container"
// import {Color_Legend_of_Transactions_Bar} from "./color_legend"
// import * as d3 from 'd3';
// import {Coordinates} from "../../superclass/coordinates"
// export class Coordinates_of_Transactions_Bar extends Coordinates
// {
//     constructor()
//     {
//         super();
//     }

//     Plot_Coordinates(): void
//     {
//         let X_Axis_Object = new X_Axis_of_Transactions_Bar();
//         let X_Axis_Generator = X_Axis_Object.Get_Axis_Generator as d3.ScaleBand<string>;

//         let Y_Axis_Object = new Y_Axis_of_Transactions_Bar();
//         let Y_Axis_Generator = Y_Axis_Object.Get_Axis_Generator;

//         // let svg = new Page_Container().Get_svg;

//         let Color_Object = new Color_Legend_of_Transactions_Bar();

//         let Color_Palette = Color_Object.Get_Color_Palette as d3.ScaleOrdinal<string, unknown, never>;
//         let Stacked_Data = Color_Object.Get_Stack_Data;


        
//         //Note Color is dictionary that holds an array
//         //Note The keys for "color" are "1, 2, 3, 4, key ,index"
//         let Arrow_Function_for_Fill = (color: Record<string, string>): type_casting.Hex_Color => 
//                                         { 
//                                             return Color_Palette(color["key"]) as type_casting.Hex_Color; 
//                                         }

//         let Arrow_Function_for_Data = (row: Record<string, string>[]): Record<string, string>[] => 
//                                         { 

//                                             return row; 
//                                         }

//         let Arrow_Function_for_X_Coordinates = (row: Record<string, string>): number => 
//                                                 { 
                                                    
//                                                     //Note Need to cast it to "unknonw" then "Monthly_Volume". Doing this won't cause an error
//                                                     let data = row["data"] as any
                                                    
//                                                     //Important "row.data["Month Year"]" is referencing the "data" function from ".data((row: any) =>". That's why it's "data"
//                                                     return X_Axis_Generator(data["Address"]); 
//                                                 }
        
//         //Important Using "any" for "row" because I don't know what the value is                                        
//         let Arrow_Function_for_Y_Coordinates = (row: Record<string, any>): number => 
//                                                 { 
//                                                     //Note row["data"]["Total Transactions"] is the total height
//                                                     // console.log(row["data"]["Total Transactions"])
//                                                     return Y_Axis_Generator(row[1]); 
//                                                 }

//         //Important Using "any" for "row" because I don't know what the value is  
//         let Arrow_Function_for_Height = (row: Record<string, any>): number => 
//                                             {
                                            
//                                             return Y_Axis_Generator(row[0]) - Y_Axis_Generator(row[1]); 
//                                             }   

//         let Arrow_Function_for_Categorized_Bars = (data: any) => 
//                                                     {
//                                                         return `${data["key"].toLowerCase()}-bar`
//                                                     }
//         //Note Create Bar
//         // let Group_Selection = svg.append("g")
//         //             .selectAll("g")
//         //             // Enter in the stack data = loop key per key = group per group
//         //             .data(Stacked_Data)
//         //             .enter()
    
//         // let Append_Group = Group_Selection
//         //             .append("g")

//         //             //Questionable Confused on what "color" is and how the "attr" "fill" works
//         //             .attr("class", Arrow_Function_for_Categorized_Bars)
//         //             .attr("fill", Arrow_Function_for_Fill)


//         // let Rectangle_Selection = Append_Group
//         //             .selectAll("rect")
//         //             // enter a second time = loop subgroup per subgroup to add all rectangles
//         //             .data(Arrow_Function_for_Data)
//         //             .enter()

//         // Rectangle_Selection
//         //     .append("rect")
//         //     .attr("x", Arrow_Function_for_X_Coordinates)
//         //     .attr("y", Arrow_Function_for_Y_Coordinates)
//         //     .attr("height", Arrow_Function_for_Height)
//         //     .attr("width", X_Axis_Generator.bandwidth())

//     }
// }