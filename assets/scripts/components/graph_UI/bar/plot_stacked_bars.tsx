import { interpolatePuBu, scaleOrdinal } from "d3";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Foreign_Object } from "./foreign_object";

export let Plot_Stacked_Bars = (): JSX.Element =>
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);
    let { X_Coordinate, Y_Coordinate, Width, Height, Dictionary_Key, Type } = Get_Tooltip_Info() as any;

    var Color_Scale;

    switch (Type)
    {
        case "transactions":
            Color_Scale = scaleOrdinal()
                    .domain(["Sold", "Bought"])
                    .range(["#F33434", "#16F480"]);
        case "volume":
            
            let Colors_for_Days_of_the_Week = ["#12F4E8", "#12E5F4", "#12C0F4", "#129DF4", "#127FF4", "#1269F4", "#1258F4"];
            // let Colors_for_Days_of_the_Week = [interpolatePuBu(0.1), interpolatePuBu(0.2), interpolatePuBu(0.3), interpolatePuBu(0.4), interpolatePuBu(0.5), interpolatePuBu(0.6), interpolatePuBu(0.7)];
            Color_Scale = scaleOrdinal()
                    .domain(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
                    .range(Colors_for_Days_of_the_Week);
    };

    return  (
            <>
            <rect x={ X_Coordinate } y={ Y_Coordinate }
                width={ Width } height={ Height } 
                className={Dictionary_Key}
                fill={Color_Scale(Dictionary_Key)}
                onMouseEnter={ Display_Grid }
                onMouseLeave={Hide_Grid}>
            </rect> 
            {/* <Foreign_Object /> */}
            {Boolean_of_Display ? <Foreign_Object /> : null}
            </>
            );  
};