import { CSSProperties } from "react";
import { Copy_to_Clipboard } from "../../../../custom_hooks/clipboard";
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";

export function Span_Combined_Row()
{
    let { Column_Name, Value_of_Column } = Get_Hover_Context();

    let Formatted_Text = `${Column_Name}:`;

    let Value_Style: CSSProperties = { 
                                                color: "#020FC5",
                                                display: "flex",
                                                alignItems: "center",
                                                // marginLeft: "10px",
                                                textDecoration: 'none',
                                                gridColumn: `2 / span 1`,
                                                justifyContent: "center"
                                                // gridAutoRows: `1 / span 1`,
                                            };
    let Column_Style: CSSProperties = { 
        color: "#020FC5",
        display: "flex",
        alignItems: "center",
        marginLeft: "10px",
        textDecoration: 'none',
        gridColumn: `1 / span 1`,
        boxSizing: "border-box",
        // gridAutoRows: `1 / span 1`,
    };

    //TODO Probably need to make a component for Copy_to_Clipboard which tells you whether you copied the text or not
    return  (
                <>
                <span style={ Column_Style }>{ Formatted_Text }</span>
                <span onClick={() => Copy_to_Clipboard(Value_of_Column)}
                key={ Formatted_Text } style={ Value_Style }>{ Value_of_Column }</span>
                </>
            );
};
};