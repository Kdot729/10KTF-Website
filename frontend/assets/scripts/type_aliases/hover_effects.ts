import { Dispatch, SetStateAction } from "react";
import { Background_Color } from "./css/css";
import { Map_Key_to_Value } from "./generic";

type Name_of_Grid_Functions = "Display_Grid" | "Hide_Grid" | "Set_Grid"

type Grid_Functions = Map_Key_to_Value<Name_of_Grid_Functions, () => void>

export type useGrid_Tuple = [Grid_Functions, boolean]

type Name_of_Background_Color_Functions = "Change_Background_Color" | "Reset_Background_Color";

type Background_Color_Functions_Functions = Map_Key_to_Value<Name_of_Background_Color_Functions, () => void>

type Type_Annotation_for_Set_Background_Color = Dispatch<SetStateAction<Background_Color>>
export type Return_Type_for_useBackground_Color = [Background_Color, Background_Color_Functions_Functions]
export type Type_Annotation_for_Descontructing_useBackground_Color = [ Background_Color: Background_Color, Set_Background_Color: Type_Annotation_for_Set_Background_Color]

export type Grid_and_Background_Color = 
{
    values: Record<"Background_Color", Background_Color> & 
            Record<"Boolean_of_Display", boolean>;
    actions:    Record<"Display_Grid_and_Change_Background_Color", () => void> &
                Record<"Hide_Grid_and_Reset_Background_Color", () => void>;
};