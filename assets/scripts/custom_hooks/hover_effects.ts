import { useState } from "react";

type Name_of_Grid_Functions = "Display_Grid" | "Hide_Grid" | "setToggle";

type Grid_Functions =   {
                            [key in Name_of_Grid_Functions]: () => void;
                        };
//TODO Fix variable names and clean up code for useGrid and useBackground_Color
export let useGrid = (Grid_State=false): [boolean, Grid_Functions]  => 
{
    let [state, setState] = useState(Grid_State);

    let Display_Grid= () => setState(true);
    let Hide_Grid = () => setState(false);
    let handleToggle = () => setState(!state);

    return  [state,
                {
                    Display_Grid,
                    Hide_Grid,
                    setToggle: handleToggle,
                },
            ];
};

export let useBackground_Color = (New_Background_Color="#2B75FF"): any => 
{
    let [Background_Color, Set_Background_Color] = useState({backgroundColor: "#c9c7c5"});

    let Change_Background_Color = () => Set_Background_Color( {backgroundColor: New_Background_Color} );
    let Reset_Background_Color = () => Set_Background_Color( {backgroundColor: "#c9c7c5"} );

    return  [Background_Color,
                {
                    Change_Background_Color,
                    Reset_Background_Color,
                },
            ];
};