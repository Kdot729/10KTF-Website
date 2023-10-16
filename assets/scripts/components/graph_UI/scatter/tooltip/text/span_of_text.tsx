import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { useBackground_Color } from "../../../../../custom_hooks/hover_effects";
import { useState, useEffect } from "react";

export function Span_of_Text(): JSX.Element
{
    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");
    let [ Is_Being_Copied, Set_is_Being_Copied ] = useState(false);
    
    useEffect(() => 
    {
        setTimeout(() => 
        {
            Set_is_Being_Copied(false);
        }, 1000);
    }, [Is_Being_Copied]); 

    let { Column_Name, Value_of_Column } = Get_Hover_Context();
    var Rendered_Value_of_Column;
    
    switch (Column_Name)
    {
        case "Hash":
        case "Seller":
        case "Buyer":
            //Note Need to assert type or substring will give us a error
            Value_of_Column = Value_of_Column as string;

            let Beginning_of_Keccak256  = Value_of_Column.substring(0, 9);
            let Ending_of_Keccak256 = Value_of_Column.substring(Value_of_Column.length - 9, Value_of_Column.length);
            
            Rendered_Value_of_Column = `${Beginning_of_Keccak256}...${Ending_of_Keccak256}`;
            break;
        case "Date":
            Value_of_Column = Value_of_Column as string;
            Rendered_Value_of_Column = Value_of_Column.replace("T", " ").concat(" UTC");
            break;
        default:
            Rendered_Value_of_Column = Value_of_Column;
            break;
    }

    let Column_Name_with_Colon = `${Column_Name}:`;

    let Copying = () => {
                            Copy_to_Clipboard(Value_of_Column);
                            Set_is_Being_Copied(true);
                        };

    //TODO Probably need to make a component for Copy_to_Clipboard which tells you whether you copied the text or not
    return  (
                <>
                <span className="tooltip-text column-text">{ Column_Name_with_Colon }</span>

                <button className="tooltip-text value-text" onClick={ Copying }
                    key={ Column_Name } style={ Background_Color }
                    onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>{ Rendered_Value_of_Column }</button>
                    { Is_Being_Copied ? <Indicator_for_Copying_Text /> : null }
                </>
            );
};

async function Copy_to_Clipboard(Text_Being_Copied: any): Promise<void>
{
    await navigator.clipboard.writeText(Text_Being_Copied)
};


//TODO Implement a state for when the span is click. When it's true trigger this component?
function Indicator_for_Copying_Text(): JSX.Element
{
    return  (
                <div className="testing">
                    <span className="copy-indicator">Copied</span>
                </div>
            )
};