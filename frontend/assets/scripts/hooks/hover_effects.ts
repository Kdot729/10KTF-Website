import { useState, SetStateAction, Dispatch } from "react";
import { Background_Color } from "../type_aliases/override_css/css";
import { Hex_or_RGB } from "../type_aliases/override_css/color";

type Name_of_Grid_Functions = "Display_Grid" | "Hide_Grid" | "Set_Grid";

type Grid_Functions =   {
                            [key in Name_of_Grid_Functions]: () => void;
                        };

//Note Because the last index in the tuple is a boolean it means it's optional. We don't have to deconstruct the boolean when we use useGrid
export let useGrid = (Grid_State: boolean = false): [Grid_Functions, boolean] => 
{
    let [Current_Grid_State, Set_Grid_State] = useState(Grid_State);

    let Display_Grid= () => Set_Grid_State(true);
    let Hide_Grid = () => Set_Grid_State(false);
    let Set_Grid = () => Set_Grid_State(!Current_Grid_State);

    return  [
                {
                    Display_Grid,
                    Hide_Grid,
                    Set_Grid
                },
                Current_Grid_State,
            ];
};

type Name_of_Background_Color_Functions = "Change_Background_Color" | "Reset_Background_Color";

type Background_Color_Functions_Functions = {
                                                [key in Name_of_Background_Color_Functions]: () => void;
                                            };

type Type_Annotation_for_Set_Background_Color = Dispatch<SetStateAction<Background_Color>>;
type Return_Type_for_useBackground_Color = [ Background_Color, Background_Color_Functions_Functions ];
type Type_Annotation_for_Descontructing_useBackground_Color = [ Background_Color: Background_Color, Set_Background_Color: Type_Annotation_for_Set_Background_Color ];

export let useBackground_Color = (Default_Background_Color: Hex_or_RGB = "#c9c7c5", New_Background_Color: Hex_or_RGB = "#2B75FF"): Return_Type_for_useBackground_Color => 
{
    let [ Background_Color, Set_Background_Color ]: Type_Annotation_for_Descontructing_useBackground_Color = useState( {backgroundColor: Default_Background_Color} );

    let Change_Background_Color = () => Set_Background_Color( {backgroundColor: New_Background_Color} );
    let Reset_Background_Color = () => Set_Background_Color( {backgroundColor: Default_Background_Color} );

    return  [ Background_Color,
                {
                    Change_Background_Color,
                    Reset_Background_Color
                },
            ];
};

type Grid_and_Background_Color = 
{
    values: Record<"Background_Color", Background_Color> & 
            Record<"Boolean_of_Display", boolean>;
    actions:    Record<"Display_Grid_and_Change_Background_Color", () => void> &
                Record<"Hide_Grid_and_Reset_Background_Color", () => void>;
};


export let Use_Grid_and_Background_Color = (): Grid_and_Background_Color =>
{
    let [{Display_Grid, Hide_Grid, Set_Grid}, Boolean_of_Display] = useGrid(false);
    let [Background_Color, {Change_Background_Color, Reset_Background_Color}] = useBackground_Color(undefined, "#1E3EB1");

    let Display_Grid_and_Change_Background_Color = (): void =>
    {
        Display_Grid();
        Change_Background_Color();
    };

    let Hide_Grid_and_Reset_Background_Color = (): void =>
    {
        Hide_Grid();
        Reset_Background_Color();
    };

    return  {
                values: 
                {
                    Boolean_of_Display,
                    Background_Color
                },
                actions: 
                {
                    Display_Grid_and_Change_Background_Color,
                    Hide_Grid_and_Reset_Background_Color
                }
            };
};
