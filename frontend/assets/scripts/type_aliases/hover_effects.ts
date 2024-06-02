import { Dispatch, SetStateAction } from "react";
import { Background_Color } from "./css/css";
import { Map_Key_to_Value } from "./generic";

type Grid_Functions = Map_Key_to_Value<`${"Display" | "Hide"}_Grid`, () => void>

export type useGrid_Tuple = [Grid_Functions, boolean]

type Background_Color_Functions_Functions = Map_Key_to_Value<`${"Change" | "Reset"}_Background_Color`, () => void>

type Dispatch_Background_Color = Dispatch<SetStateAction<Background_Color>>
export type Return_Type_for_useBackground_Color = [Background_Color, Background_Color_Functions_Functions]
export type Type_Annotation_for_Descontructing_useBackground_Color = [Background_Color: Background_Color, Set_Background_Color: Dispatch_Background_Color]

export type Grid_and_Background_Color = 
{
    values: {"Background_Color": Background_Color, "Boolean_of_Display": boolean}
    actions: {"Display_Grid_and_Change_Background_Color": () => void, "Hide_Grid_and_Reset_Background_Color": () => void}
};