import { Tooltip_Container } from "./tooltip/tooltip_container";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";

export function Plot_Coordinates()
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

    let { X_Coordinate, Y_Coordinate } = Get_Tooltip_Info();

    return  (   
                
                <g onMouseLeave={ Hide_Grid }>
                    <circle className="mark" cx={ X_Coordinate } cy={ Y_Coordinate } r={ 5 }
                        onMouseEnter={ Display_Grid }/>
                        {/* { Boolean_of_Display ? <Tooltip_Container /> : null} */}
                        <Tooltip_Container />
                </g>
            );  
};