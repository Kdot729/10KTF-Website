import { interpolatePuBu, scaleOrdinal } from "d3";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Foreign_Object } from "./foreign_object";

export let Plot_Coordinates = (): JSX.Element =>
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

    let Color_Scale = [interpolatePuBu(0.1), interpolatePuBu(0.2), interpolatePuBu(0.3), interpolatePuBu(0.4), interpolatePuBu(0.5), interpolatePuBu(0.6), interpolatePuBu(0.7)];
        
    let Testing = scaleOrdinal()
                    .domain(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
                    .range(Color_Scale);

    let { X_Coordinate, Y_Coordinate, Width, Height, Day_of_Week } = Get_Tooltip_Info() as any;
    return  (
            <>
            <rect x={ X_Coordinate } y={ Y_Coordinate }
                width={ Width } height={ Height } 
                className={Day_of_Week}
                fill={Testing(Day_of_Week)}
                onMouseEnter={ Display_Grid }
                onMouseLeave={Hide_Grid}>
            </rect> 
            {/* <Foreign_Object /> */}
            {Boolean_of_Display ? <Foreign_Object /> : null}
            </>
            );  
};