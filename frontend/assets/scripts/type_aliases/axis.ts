import { ScaleBand, ScaleLinear, ScaleTime } from "d3";
import { Month_Year_Format } from "./date";
import { Lowercased_Graph_Classification } from "./categories";

type X_Scale_Generic<X_Scale extends ScaleBand<string> | ScaleTime<number, number>> = 
{
    Function_of_X_Axis: X_Scale; 
    Shift_to_the_Right: number;
}

export type Desconstruct_Scale_Band_X = X_Scale_Generic<ScaleBand<Month_Year_Format | string>>
export type Desconstruct_Scale_Time_X = X_Scale_Generic<ScaleTime<number, number>>

export type Desconstruct_Scale_Linear_Y = {Graph_Classification: Lowercased_Graph_Classification; Function_of_Y_Axis: ScaleLinear<number, number>}

export type Desconstruct_Non_Stacked_Rectangles = Desconstruct_Scale_Linear_Y & Desconstruct_Scale_Time_X
export type Desconstruct_Stacked_Rectangles = Desconstruct_Scale_Linear_Y & Desconstruct_Scale_Band_X