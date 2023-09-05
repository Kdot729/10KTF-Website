import { useState } from "react";

type Grid_Handlers = "Display_Grid" | "Hide_Grid" | "setToggle";

export let useGrid = (grid_state=false): [boolean, Record<Grid_Handlers, () => void>]  => 
{
    let [state, setState] = useState(grid_state);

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