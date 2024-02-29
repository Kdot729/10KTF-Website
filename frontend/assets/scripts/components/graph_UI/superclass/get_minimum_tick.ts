import { ScaleLinear } from "d3";

export let Get_Minimum_Tick = (Function_of_Y_Axis: ScaleLinear<number, number, never>): number => 
{
    //Note The lowest tick value is the last element because the array is descending
    //Note If value is "falsy" which is when we're still requesting the data then use 0
    return Function_of_Y_Axis.domain().slice(-1)[0] || 0;
};