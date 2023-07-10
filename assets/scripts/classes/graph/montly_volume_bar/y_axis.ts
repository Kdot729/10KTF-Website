// import * as d3 from 'd3';
// import {Graph_Data_of_Monthly_Volume} from "./graph_data"
// import {Y_Axis} from "../../subclasses/y_axis"

// export class Y_Axis_of_Monthly_Volume_Bar extends Y_Axis
// {
//     public Axis_Generator: d3.ScaleLinear<number, number, never>;
//     private Maximum_Value: number
    
//     constructor()
//     {
        
//         super();

//         let Data_Object = new Graph_Data_of_Monthly_Volume();
//         this["Maximum_Value"] = Data_Object.Get_Maximum_Value;

//         this.Generate_Values_for_Axis();
//         this.Generate_Axis<d3.ScaleLinear<number, number, never>>();
//     }

//     Generate_Values_for_Axis(): void
//     {
//         let Upper_Bound_of_Domain = Math.ceil(this["Maximum_Value"] /100)*100

//         this["Axis_Generator"] = d3.scaleLinear()
//                     //Note Round the number to the nearest hundred
//                     .domain([0, Upper_Bound_of_Domain])
//                     .range([this["Graph_Container"]["Height"], 0]);
//     }

    
// }