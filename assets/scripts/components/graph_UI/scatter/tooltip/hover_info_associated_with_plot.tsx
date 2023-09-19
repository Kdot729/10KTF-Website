import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Div_of_Each_Hover_Info_Text } from "./div_of_each_hover_info_text";
import { Single_Column_Repeat_Rows_with_Border } from "../../../../type_annotations/tooltip/tooltip";
interface Dimensions_of_Visible_Div 
{
    Width_of_Visible_Div_of_Tooltip: number;
    Individual_Row_Height: number;
};

export function Hover_Info_Associated_with_Plot(properties: Dimensions_of_Visible_Div): JSX.Element
{
    let { Amount_of_Rows_for_Tooltip } = Get_Tooltip_Info();

    let { Width_of_Visible_Div_of_Tooltip, Individual_Row_Height } = properties;

    let CSS_of_Visible_Div_of_Tooltip: Single_Column_Repeat_Rows_with_Border =  {
                                                                                    display: "grid",
                                                                                    gridColumn: `2 / span 1`,
                                                                                    gridRow: `1 / span ${Amount_of_Rows_for_Tooltip}`,
                                                                                    gridTemplateRows: `repeat(${Amount_of_Rows_for_Tooltip}, ${Individual_Row_Height}px)`,
                                                                                    gridTemplateColumns: `${Width_of_Visible_Div_of_Tooltip}px`,
                                                                                    borderRadius: "15px",
                                                                                    border: "2px solid #20036D"  
                                                                                };

    return  (
            // <div id="tooltip-container" style={ CSS_of_Visible_Div_of_Tooltip }>
                <Div_of_Each_Hover_Info_Text />
            // </div>
            );
};