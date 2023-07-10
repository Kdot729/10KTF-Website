// import {Color_Legend} from "../../superclass/color_legend"
// import * as d3 from 'd3';

// export class Color_Legend_of_Heatmap extends Color_Legend
// {
//     Color_Palette: d3.ScaleLinear<number, number, never>;

//     constructor()
//     {
//         super();
//         this.Create_Color_Palette();

//     }

//     Create_Color_Palette(): void
//     {
//         //Important Keep the "type" as "number[]" or it will give an error
//         //Important Assume it's because range need to be a number. So the color string is actually converted to a number
//         let Colors_Used_for_Palette = ["#0CF97D" , "#026732"] as unknown as number[]

//         this["Color_Palette"] = d3.scaleLinear()
//                                 .domain([1,100])
//                                 .range(Colors_Used_for_Palette)
//     }

// }