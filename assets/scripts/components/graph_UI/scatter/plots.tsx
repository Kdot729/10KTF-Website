import { Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Rectangle_of_Tooltip } from "./tooltip/rectangle_of_tooltip";
import { Text_in_Tooltip } from "./tooltip/text_in_tooltip";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { useState } from "react";
export function Plots()
{
    let [ Display_Tooltip, Set_Display_Tooltip ] = useState(false)
    let { X_Coordinate, Y_Coordinate } = Get_Tooltip_Info();
    let Tooltip =   <>
                        <Rectangle_of_Tooltip />
                        <Text_in_Tooltip />
                    </>;

    let Show = () => Set_Display_Tooltip(true);
    let Hide = () => Set_Display_Tooltip(false);
    return  (   
                <>
                    <circle className="mark" cx={ X_Coordinate } cy={ Y_Coordinate } r={ 5 }
                        onMouseEnter={ Show } onMouseLeave={ Hide }/>
                    { Display_Tooltip ? Tooltip : null }
                    {/* {index ==1 ? Tooltip : null}  */}
                </>
            );  
}