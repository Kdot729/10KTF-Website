import { CSSProperties } from "react";
import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Text_in_Tooltip } from "./text_in_tooltip";

export function Div_of_Hover_Info(properties: any)
{
    let { Data_Row } = Get_Tooltip_Info();

    let { Width_of_Rest_of_Div, Individual_Row_Height } = properties;

    let Amount_of_Keys = Object.keys(Data_Row).length;

    let Div_of_Hover_Info_Style: CSSProperties =  {
        display: "grid",
        gridColumn: `2 / span 1`,
        gridRow: `1 / span ${Amount_of_Keys}`,
        gridTemplateRows: `repeat(${Amount_of_Keys}, ${Individual_Row_Height}px)`,
        gridTemplateColumns: `${Width_of_Rest_of_Div}px`,
        backgroundColor: "blue",
        borderRadius: "15px",
        border: "1px solid red"  
    };

    return  (
            <div style={ Div_of_Hover_Info_Style }>
                <Text_in_Tooltip />
            </div>
            );
};