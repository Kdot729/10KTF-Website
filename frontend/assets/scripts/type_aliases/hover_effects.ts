import { Dispatch, SetStateAction } from "react";
import { Background_Color } from "./css/css";
import { Map_Key_to_Value } from "./generic";

type Map_Key_to_Void<Literal_String extends string> = Map_Key_to_Value<Literal_String, () => void>

type Grid_Functions = Map_Key_to_Void<`${"Display" | "Hide"}_Grid`>

export type useGrid_Tuple = [Grid_Functions, boolean]

type Background_Color_Functions = Map_Key_to_Void<`${"Change" | "Reset"}_Background_Color`>

type Dispatch_Background_Color = Dispatch<SetStateAction<Background_Color>>
export type Return_Type_for_useBackground_Color = [Background_Color, Background_Color_Functions]
export type Type_Annotation_for_Descontructing_useBackground_Color = [Background_Color: Background_Color, Set_Background_Color: Dispatch_Background_Color]

export type Grid_and_Background_Color = 
{
    values: {"Background_Color": Background_Color, "Boolean_of_Display": boolean}
    actions: Map_Key_to_Void<"Display_Grid_and_Change_Background_Color" | "Hide_Grid_and_Reset_Background_Color">
};