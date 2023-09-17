import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";    
import { Picked_Types_for_Span } from "../../../../type_annotations/tooltip/tooltip";

export function Text_Info_in_Span() : JSX.Element
{
    let { Column_Name, Value_of_Column } = Get_Hover_Context();
    let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;

    let Info_Style: Picked_Types_for_Span = { 
                                                color: "#020FC5",
                                                display: "flex",
                                                alignItems: "center",
                                                marginLeft: "10px",
                                                marginTop: "5px",
                                                textDecoration: 'none',
                                                gridColumn: `1 / span 1`,
                                                gridAutoRows: `1 / span 1`,
                                            };
    return  (
                <span key={ Formatted_Text } style={ Info_Style }>{ Formatted_Text }</span>
            );
};
