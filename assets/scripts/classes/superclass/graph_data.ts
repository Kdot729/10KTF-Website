// import {Y_Axis_is_String_or_Number, Data_Type} from "../../type_casting/type"
// import * as d3 from 'd3';

// export abstract class Graph_Data
// {
//     private Key_to_Loop_X_Axis: string;
//     private Key_to_Loop_Y_Axis: string;

//     private readonly Data: any = Graph_Data.Get_Data_from_Script_Tag;
    
//     private Maximum_Value: number;

//     private Stored_X_Values: [];
//     private Stored_Y_Values: [];  


//     constructor() 
//     {

//     }

//     protected Loop_Through_Values<Return_Type>(Index_for_Dictionary: string): any
//     {

//         return this["Data"]
//                 .map(
//                     (Data: Y_Axis_is_String_or_Number): Return_Type => 
//                     {
//                         return Data[Index_for_Dictionary] as Return_Type
//                     })
//     }

//     protected Find_Maximum_Value(): void
//     {

//         //Note Doesn't matter which index we check. All the elements in the array are going to be of the same type
//         if (typeof this["Stored_X_Values"][0 as number] === "number")
//         {   
//             this["Maximum_Value"] = d3.max(this["Stored_X_Values"]) as unknown as number
//         }
//         else if (typeof this["Stored_Y_Values"][0 as number] === "number")
//         {
//             this["Maximum_Value"] = d3.max(this["Stored_Y_Values"]) as unknown as number
//         }
//     }

//     public static get Get_Data_from_Script_Tag(): Data_Type
//     {

//     //Note "JSON.parse" will convert it to an array. Each array index will hold a dictionary
//     return JSON.parse($("#data-json").text());

//     }

//     public get Get_Key_to_Loop_X_Axis(): string
//     {
//         return this["Key_to_Loop_X_Axis"];
//     }

//     public get Get_Key_to_Loop_Y_Axis(): string
//     {
//         return this["Key_to_Loop_Y_Axis"];
//     }

//     public get Get_Maximum_Value(): number
//     {
//         return this["Maximum_Value"]
//     }

//     public get Get_Stored_X_Values(): []
//     {
//         return this["Stored_X_Values"]
//     }

//     public get Get_Stored_Y_Values(): []
//     {
//         return this["Stored_Y_Values"]
//     }
// }
