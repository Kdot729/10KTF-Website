import * as type_casting from"../type_casting/type"
import * as d3 from 'd3';
import * as $ from "jquery";

abstract class Graph_Data
{
    public Key_to_Loop_X_Axis: string;
    public Key_to_Loop_Y_Axis: string;
    private readonly Data: any;
    private Maximum_Value: number;
    private Looped_Values: any;

    constructor() 
    {
        this["Data"] = Graph_Data.Get_Data_from_Script_Tag;
    }

    // protected Loop_Through_Values<Return_Type>(Index_for_Dictionary: string): any
    // {

    //     this["Looped_Values"] = this["Data"]
    //                             .map(
    //                             (Data: type_casting.Y_Axis_is_String_or_Number): Return_Type => {
    //                                                                                 return Data[Index_for_Dictionary] as Return_Type
    //                                                                                 })
    // }

    protected Loop_Through_Values<Return_Type>(Index_for_Dictionary: string): any
    {

        this["Looped_Values"] = this["Data"]
                                .map(
                                (Data: type_casting.Y_Axis_is_String_or_Number): Return_Type => {
                                                                                    return Data[Index_for_Dictionary] as Return_Type
                                                                                    })
    }

    protected Find_Maximum_Value(): void
    {

        if (typeof this["Data"][0][this.Key_to_Loop_X_Axis] === "number")
        {   

            this.Loop_Through_Values<number>(this.Key_to_Loop_X_Axis as string)
            this["Maximum_Value"] = d3.max(this["Looped_Values"])  as unknown as number
        }
        else if (typeof this["Data"][0][this.Key_to_Loop_Y_Axis] === "number")
        {
            this.Loop_Through_Values<number>(this.Key_to_Loop_Y_Axis as string)
            this["Maximum_Value"] = d3.max(this["Looped_Values"]) as unknown as number
        }
    }

    public static get Get_Data_from_Script_Tag(): any
    {

    //Note "JSON.parse" will convert it to an array. Each array index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

    public get Get_Key_to_Loop_X_Axis() 
    {
        return this["Key_to_Loop_X_Axis"];
    }

    public get Get_Key_to_Loop_Y_Axis() 
    {
        return this["Key_to_Loop_Y_Axis"];
    }

    public get Get_Maximum_Value()
    {
        return this["Maximum_Value"]
    }

    get Get_Looped_Values()
    {
        return this["Looped_Values"]
    }
}

export class Data_for_Basic_Scatter extends Graph_Data
{
    constructor()
    {
        super();
        this["Key_to_Loop_X_Axis"] = "Date"
        this["Key_to_Loop_Y_Axis"] = "ETH"

        this.Find_Maximum_Value();
    }

}

export class Data_for_Monthly_Volume extends Graph_Data
{
    constructor()
    {
        super();
        this["Key_to_Loop_X_Axis"] = "Month Year";
        this["Key_to_Loop_Y_Axis"] = "Total Month Sum";

        this.Find_Maximum_Value();
        this.Loop_Through_Values<string>(this["Key_to_Loop_X_Axis"]);
    }
}