import { useState, SetStateAction, Dispatch } from "react";
import { CSSProperties } from "react";
import { Hex_or_RGB } from "../type_casting/type";
type Name_of_Grid_Functions = "Display_Grid" | "Hide_Grid" | "Set_Grid";

type Grid_Functions =   {
                            [key in Name_of_Grid_Functions]: () => void;
                        };

//TODO Fix variable names and clean up code for useGrid and useBackground_Color
export let useGrid = (Grid_State=false): [boolean, Grid_Functions] => 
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

type Background_Color_Functions_Functions =   {
                            [key in Name_of_Background_Color_Functions]: () => void;
                        };


// interface DbUser {
// id: ObjectId;
// employer_id: ObjectId;

// name: string;
// age: number;
// }

// type MapObjectIdToString<PropType> = 
// PropType extends ObjectId ? string : PropType;

// type MapDbObject<T> = {
// [PropertyKey in keyof T]:
// MapObjectIdToString<T[PropertyKey]>;
// }

// type UiUser = MapDbObject<DbUser>;

// type MapObjectIdToString<PropType> = 
// PropType extends ObjectId ? string : PropType;

// type Testing = MapDbObject<CSSProperties>;

interface Only_Background_Color extends Pick<CSSProperties, "backgroundColor"> 
{
    
    backgroundColor: Hex_or_RGB;
};

// type Only_Background_Color = Pick<CSSProperties, "backgroundColor">;
type Type_Annotation_for_Set_Background_Color = Dispatch<SetStateAction<Only_Background_Color>>;

export let useBackground_Color = (New_Background_Color: Hex_or_RGB ="#2B75FF"): [Only_Background_Color, Background_Color_Functions_Functions] => 
{
    let [ Background_Color, Set_Background_Color ]: [Background_Color: Only_Background_Color, Set_Background_Color: Type_Annotation_for_Set_Background_Color] = useState({backgroundColor: "#c9c7c5"});

    let Change_Background_Color = () => Set_Background_Color( {backgroundColor: New_Background_Color});
    let Reset_Background_Color = () => Set_Background_Color( {backgroundColor: "#c9c7c5"} );

    return  [Background_Color,
                {
                    Change_Background_Color,
                    Reset_Background_Color,
                },
            ];
};
