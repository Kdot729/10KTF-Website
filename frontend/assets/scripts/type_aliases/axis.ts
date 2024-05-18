import { ScaleBand, ScaleTime } from "d3";
import { Month_Year_Format } from "./date";

type X_Scale_Generic<X_Scale extends ScaleBand<string> | ScaleTime<number, number>> = 
{
    Function_of_X_Axis: X_Scale; 
    Shift_to_the_Right: number;
}

export type Desconstruct_Scale_Band_X = X_Scale_Generic<ScaleBand<Month_Year_Format | string>>
export type Desconstruct_Scale_Time_X = X_Scale_Generic<ScaleTime<number, number>>