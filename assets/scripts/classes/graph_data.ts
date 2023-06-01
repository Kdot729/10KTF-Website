import * as type_casting from"../type_casting/type"
import * as d3 from 'd3';
import * as $ from "jquery";

abstract class Graph_Data
{
    Key_for_X_Axis: string;
    Key_for_Y_Axis: string;
    readonly Data: any;
    Maximum_Value: number | string;
    Loop_Values: any;

    constructor() 
    {
        this["Data"] = this.Get_Data_from_Script_Tag;


    }

    get Get_Data_from_Script_Tag(): any
    {

    //Note "JSON.parse" will convert it to an array. Each array index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

    Loop_Through_Values<Return_Type>(Index_for_Dictionary: string): any
    {

        this["Loop_Values"] = this["Data"].map((Data: type_casting.Y_Axis_is_Number): Return_Type => Data[Index_for_Dictionary] as Return_Type)
        // console.table(this["Loop_Values"])
    }

    Retrieve_Maximum_Value(): void
    {
        console.log(this.Key_for_Y_Axis)

        if (typeof this["Data"][0][this.Key_for_X_Axis] === "number")
        {   

            this.Loop_Through_Values<number>(this.Key_for_X_Axis as string)
            this["Maximum_Value"] = d3.max(this["Loop_Values"])
        }
        else if (typeof this["Data"][0][this.Key_for_Y_Axis] === "number")
        {
            this.Loop_Through_Values<number>(this.Key_for_Y_Axis as string)
            this["Maximum_Value"] = d3.max(this["Loop_Values"])
        }
        console.log("Jax",this["Maximum_Value"])
    }
}

export class Scatter_Graph_Data extends Graph_Data
{
    constructor()
    {
        super();
        this.Key_for_X_Axis = "Date"
        this.Key_for_Y_Axis = "ETH"
        this.Retrieve_Maximum_Value();
    }
}

export class Monthly_Volume_Graph_Data extends Graph_Data
{
    constructor()
    {
        super();
        this.Key_for_X_Axis = "Month Year";
        this.Key_for_Y_Axis = "Total Month Sum";
        this.Retrieve_Maximum_Value();
        this.Loop_Through_Values<string>(this.Key_for_X_Axis);
    }
}