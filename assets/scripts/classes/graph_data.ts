import * as type_casting from"../type_casting/type"
import * as d3 from 'd3';
import * as $ from "jquery";

export class Graph_Data
{
    protected Key_for_X_Axis: string;
    protected Key_for_Y_Axis: string;
    readonly Data: any;
    protected Maximum_Value: number | string;
    Loop_Values: any;

    constructor() 
    {
        this["Data"] = this.Get_Data_from_Script_Tag;
        this["Loop_Values"] = this.Loop_Through_Values<string>(this.Key_for_X_Axis);
    }

    get Get_Data_from_Script_Tag(): any
    {

    //Note "JSON.parse" will convert it to an array. Each array index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

    Loop_Through_Values<Return_Type>(Index_for_Dictionary: string): any
    {

        this["Loop_Values"] = this["Data"].map((Data: type_casting.Y_Axis_is_Number): Return_Type => Data[Index_for_Dictionary] as Return_Type)
    }

    Retrieve_Maximum_Value(): void
    {

        if (typeof this["Data"][0][this.Key_for_X_Axis] === "number")
        {   
            let Array_of_Values = this.Loop_Through_Values<number>(this.Key_for_X_Axis as string)
            this["Maximum_Value"] = d3.max(Array_of_Values)
        }
        else if (typeof this["Data"][0][this.Key_for_Y_Axis] === "number")
        {
            let Array_of_Values = this.Loop_Through_Values<number>(this.Key_for_Y_Axis as string)
            this["Maximum_Value"] = d3.max(Array_of_Values)
        }
    }
}