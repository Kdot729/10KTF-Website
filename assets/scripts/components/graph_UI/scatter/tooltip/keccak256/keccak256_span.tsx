import { CSSProperties } from "react";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Picked_Types_for_Span } from "../../../../../type_annotations/tooltip/tooltip";

export function Testing_Span()
{
    let { Column_Name, Value_of_Column } = Get_Hover_Context();


    //Note Need to assert type or substring will give us a error
    Value_of_Column = Value_of_Column as string

    let Beginning_of_Keccak256  = Value_of_Column.substring(0, 5)
    let Ending_of_Keccak256 = Value_of_Column.substring(Value_of_Column.length - 5, Value_of_Column.length)
    
    Value_of_Column = `${Beginning_of_Keccak256}...${Ending_of_Keccak256}`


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
        justifyContent: "center",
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

async function Copy_to_Clipboard(Text_Being_Copied: any)
{
    await navigator.clipboard.writeText(Text_Being_Copied)
};