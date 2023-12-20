import { Foreign_Object } from "../tooltip/foreign_object";
import { useGrid } from "../../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Shift_to_the_Right } from "../axis/x_axis";

export function Plot_Coordinates()
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

    let { X_Coordinate, Y_Coordinate } = Get_Tooltip_Info();

    return  (   
                <g onMouseLeave={ Hide_Grid }>
                    <rect className="plot" 
                        //Note Plus 51 because sidebar is 50 and 1 is to align the x axis with y axis
                        x={ X_Coordinate + Shift_to_the_Right()} y={ Y_Coordinate }
                        width={ 5 } height={ 5 }
                        onMouseEnter={ Display_Grid }/>
                        { Boolean_of_Display ? <Foreign_Object />: null}
                </g>
            );  
};