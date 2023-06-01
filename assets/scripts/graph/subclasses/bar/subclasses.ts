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
//         // this.Key_for_X_Axis = "Month Year";
//         // this.Key_for_Y_Axis = "Total Month Sum";
//         this.Number_of_Ticks_X = 20;
//         // this.Data = this.Get_Data_from_Script_Tag;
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


// }