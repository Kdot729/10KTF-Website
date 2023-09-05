import { CSSProperties } from "react";
import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Div_of_Each_Hover_Info_Text } from "./div_of_each_hover_info_text";
interface Dimension_of_Tooltip 
{
    Width_of_Rest_of_Div: number;
    Individual_Row_Height: number;
}
export function Hover_Info_Associated_with_Plot(properties: Dimension_of_Tooltip): JSX.Element
{
    let { Amount_of_Rows_for_Tooltip } = Get_Tooltip_Info();

    let { Width_of_Rest_of_Div, Individual_Row_Height } = properties;

    let CSS_of_Visible_Div_of_Tooltop: CSSProperties =  {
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
            <div id="tooltip-visible-div" style={ CSS_of_Visible_Div_of_Tooltop }>
                <Div_of_Each_Hover_Info_Text />
            </div>
            );
};