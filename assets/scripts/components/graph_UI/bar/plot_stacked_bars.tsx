import { interpolatePuBu, scaleOrdinal, scaleSequential } from "d3";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Setup_Foreign_Object } from "./setup_foreign_object";

export let Plot_Stacked_Bars = (): JSX.Element =>
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);
    let { Type, X_Coordinate, Y_Coordinate, Width, Height, Dictionary_Key, Ordinal_Domain, Ordinal_Range, Dictionary_Key_Value } = Get_Tooltip_Info() as any;

    let Color_Scale = Determine_Color_Scale(Type, Ordinal_Domain);

    var Key_for_Color_Palette;

    switch (Type)
    {
        case "heatmap":
            Key_for_Color_Palette = Dictionary_Key_Value;
            break;
        default:
            Key_for_Color_Palette = Dictionary_Key;
            break;
    }
    console.log(Dictionary_Key)
    return  (
            <>
            <rect x={ X_Coordinate } y={ Y_Coordinate }
                width={ Width } height={ Height } 
                className={Dictionary_Key}
                fill={Color_Scale(Key_for_Color_Palette)}
                onMouseEnter={ Display_Grid }
                onMouseLeave={Hide_Grid}>
            </rect> 
            {/* <Setup_Foreign_Object /> */}
            {Boolean_of_Display ? <Setup_Foreign_Object /> : null}
            </>
            );  
};

let Determine_Color_Scale = (Type: string, Ordinal_Domain): any =>
{
    switch (Type)
    {
        case "heatmap":
            return scaleSequential()
                    .interpolator(interpolatePuBu)
                    .domain([0, 350]);
        case "volume":
            let Color_Scale = [interpolatePuBu(0.1), interpolatePuBu(0.2), interpolatePuBu(0.3), interpolatePuBu(0.4), interpolatePuBu(0.5), interpolatePuBu(0.6), interpolatePuBu(0.7)];
        
            return scaleOrdinal()
            .domain(Ordinal_Domain)
            .range(Color_Scale);
        case "transactions":
            return scaleOrdinal()
            .domain(Ordinal_Domain)
            .range(["#F33434","#16F480"])
    };
};