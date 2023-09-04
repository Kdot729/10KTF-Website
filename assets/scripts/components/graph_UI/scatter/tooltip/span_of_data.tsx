import { CSSProperties } from "react";
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";    
import { External_Website_Icon_for_Hash } from "./icon/external_website_icons_for_hash";
import { External_Website_Icon_for_Address } from "./icon/external_website_icon_for_address";
import { Loops_Icons } from "./icon/loop_icons";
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
                {/* { Column_Name == "Hash" ? <External_Website_Icon_for_Hash /> : null}
                { (Column_Name == "Seller") || (Column_Name == "Buyer")  ? <External_Website_Icon_for_Address /> : null} */}
                <Loops_Icons />
                </>
            );
};
