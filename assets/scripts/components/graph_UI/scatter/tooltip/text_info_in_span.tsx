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
                                                textDecoration: 'none',
                                                gridColumn: `1 / span 1`,
                                                gridAutoRows: `1 / span 1`,
                                            };

    //TODO Probably need to make a component for Copy_to_Clipboard which tells you whether you copied the text or not
    return  (
                <span onClick={() => Copy_to_Clipboard(Value_of_Column)}
                key={ Formatted_Text } style={ Info_Style }>{ Formatted_Text.substring(0,25) }</span>
            );
};

async function Copy_to_Clipboard(Text_Being_Copied: any)
{
    await navigator.clipboard.writeText(Text_Being_Copied)
};