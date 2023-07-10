// import * as d3 from 'd3';
// import {Graph_Data_of_Heatmap} from "./graph_data"
// import {Y_Axis} from "../../subclasses/y_axis"

// export class Y_Axis_of_Heatmap extends Y_Axis
// {
//     public Axis_Generator: any;
//     private Maximum_Value: number
//     public Number_of_Ticks: number = 7;
//     Stored_Y_Values: any;
//     constructor()
//     {
        
//         super();

//         let Data_Object = new Graph_Data_of_Heatmap();
//         this["Maximum_Value"] = Data_Object.Get_Maximum_Value;

//         this["Stored_Y_Values"] = Data_Object.Get_Stored_Y_Values
//         this.Generate_Values_for_Axis();
//         this.Generate_Axis<d3.ScaleLinear<number, number, never>>();
//     }

//     Generate_Values_for_Axis(): void
//     {

//         this["Axis_Generator"] = d3.scaleBand()
//                     //Note Round the number to the nearest hundred
//                     .domain(this["Stored_Y_Values"])
//                     .range([this["Graph_Container"]["Height"], 0]);
//     }

    
// }