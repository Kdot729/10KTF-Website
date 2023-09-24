import { CSSProperties } from "react";
import { Copy_to_Clipboard } from "../../../../custom_hooks/clipboard";
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";

export function Span_Combined_Row()
{
    let { Column_Name, Value_of_Column } = Get_Hover_Context();

    let Formatted_Text = `${Column_Name}:`;

    let Value_Style: CSSProperties = { 
                                                color: "#020FC5",
                                                display: "grid",
                                                gridColumn: `1 / span 2`,
                                                gridRow: `4 / span 1`
                                            };

    //TODO Probably need to make a component for Copy_to_Clipboard which tells you whether you copied the text or not
    return  (
                <div style={Value_Style}>
                </div>
            );
};
