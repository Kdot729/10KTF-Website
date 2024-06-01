import { useState } from "react";
import { Hex_or_RGB } from "../type_aliases/css/color";
import { Grid_and_Background_Color, Return_Type_for_useBackground_Color, Type_Annotation_for_Descontructing_useBackground_Color, useGrid_Tuple } from "../type_aliases/hover_effects";

//Note Because the last index in the tuple is a boolean it means it's optional. We don't have to deconstruct the boolean when we use useGrid
export let useGrid = (Grid_State: boolean = false): useGrid_Tuple => 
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

export let useBackground_Color = (Default_Background_Color: Hex_or_RGB = "#c9c7c5", New_Background_Color: Hex_or_RGB = "#2B75FF"): Return_Type_for_useBackground_Color => 
{
    let [ Background_Color, Set_Background_Color ]: Type_Annotation_for_Descontructing_useBackground_Color = useState( {backgroundColor: Default_Background_Color} );

    let Background_Color_Function = (Background_Color: Hex_or_RGB) => Set_Background_Color( {backgroundColor: Background_Color})
    let Change_Background_Color = () => Background_Color_Function(New_Background_Color)
    let Reset_Background_Color = () => Background_Color_Function(Default_Background_Color)

    return  [ Background_Color,
                {
                    Change_Background_Color,
                    Reset_Background_Color
                },
            ];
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
