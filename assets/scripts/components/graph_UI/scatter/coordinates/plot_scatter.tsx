import { Setup_Foreign_Object } from "../tooltip/setup_foreign_object";
import { useGrid } from "../../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";

export let Plot_Scatter = (): JSX.Element =>
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

    let { X_Coordinate, Y_Coordinate  } = Get_Tooltip_Info();

    return  (   
                <g onMouseLeave={ Hide_Grid }>
                    <rect className="plot"
                        x={ X_Coordinate} y={ Y_Coordinate }
                        width={ 5 } height={ 5 }
                        onMouseEnter={ Display_Grid }/>
                        { Boolean_of_Display ? <Setup_Foreign_Object />: null}
                </g>
            );  
};