// import * as d3 from 'd3';
// import {Graph_Data_of_Heatmap} from "./graph_data"
// import {X_Axis} from "../../subclasses/x_axis"

// export class X_Axis_of_Heatmap extends X_Axis
// {
//     public Axis_Generator: d3.ScaleBand<string>;
//     private X_Values: [];


//     constructor()
//     {
//         super();

//         let Data_Object = new Graph_Data_of_Heatmap();
//         this["X_Values"] = Data_Object.Get_Stored_X_Values;


//         this.Generate_Values_for_Axis();
//         this.Generate_Axis<d3.ScaleBand<string>>();
//     }

//     Generate_Values_for_Axis(): void
//     {

//         this["Axis_Generator"] = d3.scaleBand()
//                                     .domain(this["X_Values"])
//                                     .range([0, this["Graph_Container"]["Width"] * 0.95])


//     }

//     Extra_Functions_to_Modify_Axis(): void
//     {
//         // this["svg"].call(<any>this["Generated_Axis"].tickSize(-this["Graph_Container"]["Height"]));
//         this["svg"].call(<any>this["Generated_Axis"]);
        
//     }
// }