import { interpolatePuBu, scaleOrdinal } from "d3";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Foreign_Object } from "./foreign_object";

export let Plot_Coordinates = (): JSX.Element =>
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

    let Color_Scale = scaleOrdinal()
                    .domain(["Sold", "Bought"])
                    .range(["#F33434", "#16F480"]);

    let { X_Coordinate, Y_Coordinate, Width, Height, Type } = Get_Tooltip_Info() as any;

    return  (
            <>
            <rect x={ X_Coordinate } y={ Y_Coordinate }
                width={ Width } height={ Height } 
                className={Type}
                fill={Color_Scale(Type)}
                onMouseEnter={ Display_Grid }
                onMouseLeave={Hide_Grid}>
            </rect> 
            {/* <Foreign_Object /> */}
            {Boolean_of_Display ? <Foreign_Object /> : null}
            </>
            );  
};