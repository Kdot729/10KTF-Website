// import { Base_Graph } from "../../superclass";
// import * as interface_casting from "../../../type_casting/interface"
// import * as type_casting from "../../../type_casting/type"
// import * as d3 from 'd3';


// export class Volume_Monthly_Class extends Base_Graph implements interface_casting.Axis_Generator
// {
//     X_Axis_Generator: d3.ScaleBand<string>;
//     Y_Axis_Generator: d3.ScaleLinear<number, number, never>;
//     Number_of_Ticks_X: number;

    

//     private Group_Color: d3.ScaleOrdinal<string, unknown, never>;
//     private stackedData: any;

//     constructor()
//     {
//         super();
//         this.Key_for_X_Axis = "Month Year";
//         this.Key_for_Y_Axis = "Total Month Sum";
//         this.Number_of_Ticks_X = 20;
//         // this.Data = this.Get_Data_from_Script_Tag;
//     }

//     // Note Bar "Generate_Values_for_X_Axis"
//     Generate_Values_for_X_Axis(): void
//     {
//         let X_Values = this.Loop_Through_Values<string>(this.Key_for_X_Axis)
//         this["X_Axis_Generator"] = d3.scaleBand()
        
//                                     // layout.Create_X_Values("Month Year")
//                                     .domain(X_Values)
//                                     .range([0, this["Graph_Container"]["Width"] * 0.95])
//                                     .padding(0.05);
//     }

//     // Note Bar "Generate_X_Axis"
//     Generate_X_Axis(): void
//     {
//         this["X_Axis"] = d3.axisBottom(this["X_Axis_Generator"])
//                             .ticks(20);          
//     }

//     Generate_Values_for_Y_Axis(): void
//     {
//         let Upper_Bound_of_Domain = Math.ceil(this["Maximum_Value"] as number /100)*100

//         this["Y_Axis_Generator"] = d3.scaleLinear()
//                     //Note Round the number to the nearest hundred
//                     .domain([0, Upper_Bound_of_Domain])
//                     .range([this["Graph_Container"]["Height"], 0]);
//     }


//     Generate_Y_Axis(): void
//     {
//         this["Y_Axis"] = d3.axisLeft(this["Y_Axis_Generator"])
//                             .ticks(10)

//                             //Important Harded coding the "tickSize"
//                             //Note "tickSize" is the "grid lines"
//                             .tickSize(-2050);
                            
//                             //Important this should remove the y tick line near the number but it's giving an error
//                             // .selectAll(".domain, .tickline")
//                             // .remove();
//     }

//     Check_for_Colors(): void
//     {
//         this.Group_Color = this.Create_Color_Palette();

//         //Note Stacking the data
//         this.stackedData = this.Stack_Data(this.Group_Color, this["Data"]);
//     }

//     Create_Color_Palette(): d3.ScaleOrdinal<string, unknown, never>
//     {
//         return d3.scaleOrdinal()
//                 .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
//                 .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
//     }

//     //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
//     //Important Confused  what the return type is. So, using
//     Stack_Data(Group_Color: d3.ScaleOrdinal<string, unknown, never>, Bar_Data: any): any
//     {

//         return d3.stack()
//                     .keys(Group_Color.domain())(Bar_Data);
//     }

//     Plot_Coordinates(): void
//     {

//         //Note Color is dictionary that holds an array
//         //Note The keys for "color" are "1, 2, 3, 4, key ,index"
//         let Arrow_Function_for_Fill = (color: Record<string, string>): type_casting.Hex_Color => 
//                                         { 
//                                             return this.Group_Color(color["key"]) as type_casting.Hex_Color; 
//                                         }

//         const color : { [key: string]: any } = {
//             red: null,
//             green: null,
//             blue: null
//         };
//         let Arrow_Function_for_X_Coordinate = (row: Record<string, string>): number => 
//                                                 { 
//                                                     // console.log(Object.keys(row))
//                                                     // console.log(row)
//                                                     // console.log(row["0"])
//                                                     // console.log(row["data"][0])
                                                    
//                                                     //Note Need to cast it to "unknonw" then "interface_casting.Monthly_Volume". Doing this won't cause an error
//                                                     let data = row["data"] as unknown as interface_casting.Monthly_Volume

//                                                     // let date = data["Month Year"];

                                                    
//                                                     //Important "row.data["Month Year"]" is referencing the "data" function from ".data((row: any) =>". That's why it's "data"
//                                                     return this["X_Axis_Generator"](data["Month Year"]); 
//                                                 }

//         let Arrow_Function_for_Y_Coordinate = (row: any): number => 
//                                                 { 
//                                                     // console.table(row["1"])
//                                                     // console.table(row[1])
//                                                     return this["Y_Axis_Generator"](row[1]); 
//                                                 }

//         let Arrow_Function_for_Height = (row: any): number => 
//                                             {
//                                             // console.table(row)
//                                             // console.table(Y_Axis_Generator(row[0]) - Y_Axis_Generator(row[1]))
//                                             return this["Y_Axis_Generator"](row[0]) - this["Y_Axis_Generator"](row[1]); 
//                                             }
//         //Note Create Bar
//         this["svg"].append("g")
//                     .selectAll("g")
//                     // Enter in the stack data = loop key per key = group per group
//                     .data(this.stackedData)
//                     .enter()
//                     .append("g")

//                     //Questionable Confused on what "color" is and how the "attr" "fill" works
//                     //TODO Need to understand what "color" is put all arrow functions into variables to make it more readable
//                     .attr("fill", Arrow_Function_for_Fill)
//                     .selectAll("rect")
//                     // enter a second time = loop subgroup per subgroup to add all rectangles
//                     .data((row: Record<string, string>[]): Record<string, string>[] => 
//                         { 
//                             // console.log(row)
//                             // console.log(Object.keys(row))
//                             return row; 
//                         })
//                     .enter()
//                     .append("rect")

//                         //Important not sure what the "type" for "row" is, so used "any"
//                         .attr("x", Arrow_Function_for_X_Coordinate)
//                         .attr("y", Arrow_Function_for_Y_Coordinate)
//                         .attr("height", Arrow_Function_for_Height)
//                         .attr("width", this["X_Axis_Generator"].bandwidth())

//     }
// }