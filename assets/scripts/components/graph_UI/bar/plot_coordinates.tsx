import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Foreign_Object } from "./foreign_object";

export function Plot_Coordinates(): JSX.Element
{

    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

    let { X_Coordinate, Y_Coordinate, Width, Height } = Get_Tooltip_Info() as any;
    return  (
            <g onMouseLeave={ Hide_Grid }>
            <rect x={ X_Coordinate } y={ Y_Coordinate }
                width={ Width } height={ Height } 
                onMouseEnter={ Display_Grid }>
            </rect>
            {Boolean_of_Display ? <Foreign_Object /> : null}
            </g>
            )
}