import { CSSProperties } from "react";
import { External_Website_Icon } from "./icon/external_website_icon";
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";    
import { Address_Buttons } from "./icon/address_buttons";

export function Span_of_Data() : JSX.Element
{
    let { Column_Name, Value_of_Column } = Get_Hover_Context();
    let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;

    let Info_Style: CSSProperties =     { 
                                            color: "blue",
                                            display: "flex",
                                            alignItems: "center",
                                            marginLeft: "10px",
                                            marginTop: "5px",
                                            textDecoration: 'none',
                                            gridColumn: `1 / span 1`,
                                            gridAutoRows: `1 / span 1`,
                                        };
    return  (
                <>
                <span key={ Formatted_Text } style={ Info_Style }>{ Formatted_Text }</span>
                <Address_Buttons />
                </>
            );
};
