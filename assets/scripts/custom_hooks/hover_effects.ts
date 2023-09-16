import { useState, SetStateAction, Dispatch } from "react";
import { Background_Color } from "../type_annotations/override_css/css";
import { Hex_or_RGB } from "../type_annotations/override_css/color";
type Name_of_Grid_Functions = "Display_Grid" | "Hide_Grid" | "Set_Grid";

type Grid_Functions =   {
                            [key in Name_of_Grid_Functions]: () => void;
                        };

//TODO Fix variable names and clean up code for useGrid and useBackground_Color
export let useGrid = (Grid_State: boolean = false): [boolean, Grid_Functions] => 
{
    let [ Current_Grid_State, Set_Grid_State ] = useState(Grid_State);

    let Display_Grid= () => Set_Grid_State(true);
    let Hide_Grid = () => Set_Grid_State(false);
    let Set_Grid = () => Set_Grid_State(!Current_Grid_State);

    return  [ Current_Grid_State,
                {
                    Display_Grid,
                    Hide_Grid,
                    Set_Grid
                },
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
    let [ Background_Color, Set_Background_Color ]: Type_Annotation_for_Descontructing_useBackground_Color = useState( {backgroundColor: "#c9c7c5"} );

    let Change_Background_Color = () => Set_Background_Color( {backgroundColor: New_Background_Color} );
    let Reset_Background_Color = () => Set_Background_Color( {backgroundColor: Default_Background_Color} );

    return  [ Background_Color,
                {
                    Change_Background_Color,
                    Reset_Background_Color,
                },
            ];
};

type Type_Annotation_for_Set_Grid_and_Background_Color = Dispatch<SetStateAction<Background_Color>>;
type Type_Annotation_for_Descontructing_Use_Grid_and_Background_Color= [ Background_Color: Background_Color, Set_Background_Color: Type_Annotation_for_Set_Background_Color ];

//TODO Need to add type annotation to function, "Use_Grid_and_Background_Color"
//! "Outer_Key" and "Testing" was an attempt to add type annotations
type Outer_Key = "values" | "actions";

// type Testing = 
// {
//     [key in Outer_Key]: Record<string, boolean | string | Function | Background_Color>;
// };

type Testing = 
{
    values: Record<"Background_Color", Background_Color> & Record<"Boolean_of_Display", boolean>;
    actions: Record<"Display_Grid_and_Change_Background_Color" | "Hide_Grid_and_Reset_Background_Color", () => void>;
    // [key in Outer_Key]: Record<"Boolean_of_Display" | "Background_Color" | "Display_Grid_and_Change_Background_Color" | "Hide_Grid_and_Reset_Background_Color", boolean | Function | any>;
};


export let Use_Grid_and_Background_Color = (): Testing =>
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);
    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color(undefined, "#1E3EB1");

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

    console.table({
        values: 
        {
            Boolean_of_Display,
            Background_Color
        }})
    return {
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
