import { interpolatePuBu, scaleOrdinal } from "d3";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Setup_Foreign_Object } from "./setup_foreign_object";

export let Plot_Stacked_Bars = (): JSX.Element =>
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);
    let { X_Coordinate, Y_Coordinate, Width, Height, Dictionary_Key, Ordinal_Domain, Ordinal_Range, Type } = Get_Tooltip_Info() as any;

    let Color_Scale = scaleOrdinal()
    .domain(Ordinal_Domain)
    .range(Ordinal_Range);

    return  (
            <>
            <rect x={ X_Coordinate } y={ Y_Coordinate }
                width={ Width } height={ Height } 
                className={Dictionary_Key}
                fill={Color_Scale(Dictionary_Key)}
                onMouseEnter={ Display_Grid }
                onMouseLeave={Hide_Grid}>
            </rect> 
            {/* <Setup_Foreign_Object /> */}
            {Boolean_of_Display ? <Setup_Foreign_Object /> : null}
            </>
            );  
};