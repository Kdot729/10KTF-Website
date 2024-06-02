import { Dispatch, SetStateAction } from "react";
import { Background_Color } from "./css/css";
import { Map_Key_to_Value } from "./generic";

//#region Literals
type Background_Color_Literal = "Background_Color"
type Capitalized_Grid_Literal = "Grid"
//#endregion

type Map_Key_to_Void<Literal_String extends string> = Map_Key_to_Value<Literal_String, () => void>

type Grid_Functions = Map_Key_to_Void<`${"Display" | "Hide"}_${Capitalized_Grid_Literal}`>

export type useGrid_Tuple = [Grid_Functions, boolean]

type Background_Color_Functions = Map_Key_to_Void<`${"Change" | "Reset"}_${Background_Color_Literal}`>

type Dispatch_Background_Color = Dispatch<SetStateAction<Background_Color>>
export type Return_Type_for_useBackground_Color = [Background_Color, Background_Color_Functions]
export type Type_Annotation_for_Descontructing_useBackground_Color = [Background_Color: Background_Color, Set_Background_Color: Dispatch_Background_Color]

export type Grid_and_Background_Color = 
{
    values: Record<Background_Color_Literal, Background_Color> & {"Boolean_of_Display": boolean}
    actions: Map_Key_to_Void<`Display_${Capitalized_Grid_Literal}_and_Change_${Background_Color_Literal}` | `Hide_${Capitalized_Grid_Literal}_and_Reset_${Background_Color_Literal}`>
};