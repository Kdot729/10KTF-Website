import { ScaleBand } from "d3";

export let Calculate_X_Coordinate = (Type: string, Function_of_X_Axis: ScaleBand<string>, X_Tick_Value: string): number =>
{
    switch (Type)
    {
        case "volume":
            let Half_of_the_Width_of_the_Rectangle = Function_of_X_Axis.bandwidth() / 2;
            return Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;
        case "basic":
            return Function_of_X_Axis(X_Tick_Value) - 200;
        default:
            return Function_of_X_Axis(X_Tick_Value);
    };
};