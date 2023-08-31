import { Rectangle_of_Tooltip } from "./tooltip/rectangle_of_tooltip";
import { Text_in_Tooltip } from "./tooltip/text_in_tooltip";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";

export function Plot_Coordinates()
{
    let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(false);

    let { X_Coordinate, Y_Coordinate } = Get_Tooltip_Info();
    let Tooltip =   <>
                        <Rectangle_of_Tooltip />
                        <Text_in_Tooltip />
                    </>;
    return  (   
                <>
                    <circle className="mark" cx={ X_Coordinate } cy={ Y_Coordinate } r={ 5 }
                        onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }/>
                        <Rectangle_of_Tooltip />
                        <Text_in_Tooltip />
                    {/* { isToggle ? Tooltip : null } */}
                </>
            );  
}