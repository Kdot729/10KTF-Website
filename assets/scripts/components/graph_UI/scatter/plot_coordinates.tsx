import { Tooltip_Container } from "./tooltip/rectangle_of_tooltip";
import { Text_in_Tooltip } from "./tooltip/text_in_tooltip";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { CSSProperties } from "react";

export function Plot_Coordinates()
{
    let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(false);

    let { X_Coordinate, Y_Coordinate} = Get_Tooltip_Info();

    return  (   
                
                <g onMouseLeave={ Hide_Grid }>
                    <circle className="mark" cx={ X_Coordinate } cy={ Y_Coordinate } r={ 5 }
                        onMouseEnter={ Display_Grid }/>
                        {/* { isToggle ? <Tooltip_Container /> : null} */}
                        <Tooltip_Container />
                </g>
            );  
};