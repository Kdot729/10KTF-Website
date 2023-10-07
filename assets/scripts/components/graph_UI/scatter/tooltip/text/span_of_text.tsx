import { CSSProperties } from "react";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { useBackground_Color } from "../../../../../custom_hooks/hover_effects";

export function Span_of_Text(): JSX.Element
{
    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");
    let { Column_Name, Value_of_Column } = Get_Hover_Context();

    switch (Column_Name)
    {
        case "Hash":
        case "Seller":
        case "Buyer":
            //Note Need to assert type or substring will give us a error
            Value_of_Column = Value_of_Column as string;

            let Beginning_of_Keccak256  = Value_of_Column.substring(0, 9);
            let Ending_of_Keccak256 = Value_of_Column.substring(Value_of_Column.length - 9, Value_of_Column.length);
            
            Value_of_Column = `${Beginning_of_Keccak256}...${Ending_of_Keccak256}`;
            break;
        case "Date":
            Value_of_Column = Value_of_Column as string;
            Value_of_Column = Value_of_Column.replace("T", " ").concat(" UTC");
        default:
            break;
    }

    let Column_Name_with_Colon = `${Column_Name}:`;

    let Base_CSS_of_Span =  {
                                display: "flex",
                                textDecoration: 'none',
                                color: "#020FC5"
                            };

    let CSS_of_Column_Span =    {
                                    gridColumn: `1 / span 1`,
                                    ...Base_CSS_of_Span
                                } as CSSProperties;

    let CSS_of_Value_Span =    {
                                    gridColumn: `2 / span 1`,
                                    ...Base_CSS_of_Span,
                                    ...Background_Color
                                } as CSSProperties;

    //TODO Probably need to make a component for Copy_to_Clipboard which tells you whether you copied the text or not
    return  (
                <>
                <span className="tooltip-text" style={ CSS_of_Column_Span }>{ Column_Name_with_Colon }</span>

                <span className="tooltip-text" onClick={() => Copy_to_Clipboard(Value_of_Column)}
                    key={ Column_Name } style={ CSS_of_Value_Span }
                    onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>{ Value_of_Column }</span>
                </>
            );
};

//TODO Need to fix the copy because it's not copying the full address. It's copying part of the address with "..."
async function Copy_to_Clipboard(Text_Being_Copied: any)
{
    await navigator.clipboard.writeText(Text_Being_Copied)
};