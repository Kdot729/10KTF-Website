import { CSSProperties } from "react";
import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Div_of_Each_Hover_Info_Text } from "./div_of_each_hover_info_text";

export function Hover_Info_Associated_with_Plot(properties: any)
{
    let { Amount_of_Rows_for_Tooltip } = Get_Tooltip_Info();

    let { Width_of_Rest_of_Div, Individual_Row_Height } = properties;

    let Hover_Info_Associated_with_Plot_Style: CSSProperties =  {
        display: "grid",
        gridColumn: `2 / span 1`,
        gridRow: `1 / span ${Amount_of_Rows_for_Tooltip}`,
        gridTemplateRows: `repeat(${Amount_of_Rows_for_Tooltip}, ${Individual_Row_Height}px)`,
        gridTemplateColumns: `${Width_of_Rest_of_Div}px`,
        backgroundColor: "blue",
        borderRadius: "15px",
        border: "1px solid red"  
    };

    return  (
            <div id="tooltip-visible-div" style={ Hover_Info_Associated_with_Plot_Style }>
                <Div_of_Each_Hover_Info_Text />
            </div>
            );
};