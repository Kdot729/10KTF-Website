// import {Color_Legend} from "../../superclass/color_legend"
// import * as d3 from 'd3';
// import {Graph_Data_of_Transactions_Bar} from "./graph_data"
// import {Data_Format_of_Transactions_Bar} from "../../../type_casting/interface"

// export class Color_Legend_of_Transactions_Bar extends Color_Legend
// {
//     Color_Palette: d3.ScaleOrdinal<string, unknown, never>;

//     //Important Using "any" for "Record" because I don't know what the value is  
//     Stacked_Data: Record<string, any>;


//     constructor()
//     {
//         super();
//         this.Create_Color_Palette();
//         this.Stack_Data();
//     }

//     Create_Color_Palette(): void
//     {
//         this["Color_Palette"] = d3.scaleOrdinal()
//                 .domain(["Sold", "Bought"])
//                 .range(["#F33434","#16F480"]);
//     }

//     //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
//     //Important Confused  what the return type is. So, using
//     Stack_Data(): void
//     {
//         let data = Graph_Data_of_Transactions_Bar.Get_Data_from_Script_Tag as unknown as [];

//         this["Stacked_Data"] = d3.stack()
//                     .keys(this["Color_Palette"].domain())
//                     (data);
//     }

// }