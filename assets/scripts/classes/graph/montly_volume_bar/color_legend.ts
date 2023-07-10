// import {Color_Legend} from "../../superclass/color_legend"
// import {Graph_Data_of_Monthly_Volume} from "./graph_data"
// import * as d3 from 'd3';

// export class Color_Legend_of_Monthly_Volume_Bar extends Color_Legend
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
//                 .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
//                 .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
//     }

//     //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
//     //Important Confused  what the return type is. So, using
//     Stack_Data(): void
//     {
//         let data = Graph_Data_of_Monthly_Volume.Get_Data_from_Script_Tag as unknown as [];

//         this["Stacked_Data"] = d3.stack()
//                     .keys(this["Color_Palette"].domain())
//                     (data);
//     }

// }