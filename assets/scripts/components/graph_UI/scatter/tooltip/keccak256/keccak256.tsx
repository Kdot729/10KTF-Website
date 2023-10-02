import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../../custom_hooks/hover_effects";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Render_Children } from "../children";
import { Span_of_Text } from "../span_of_text";
import { Icon_Container } from "../icon_container";
import { FontAwesomeIcon, FontAwesomeIconProps } from '@fortawesome/react-fontawesome'
import { faCaretRight } from '@fortawesome/free-solid-svg-icons'
import { useRef, forwardRef } from "react";
import { FontawesomeObject } from "@fortawesome/fontawesome-svg-core";
export function Keccak256()
{

    let Reference_of_Seller: any = useRef();
    let Reference_of_Buyer: any = useRef();
    let Grid_Attributes =   {
                                display: "grid",
                                gridAutoRows: "1 / span 1",
                                gridColumn: "1 / span 1",
                                gridTemplateColumns: "55px 185px 30px"
                            } as CSSProperties;

    let { Column_Name } = Get_Hover_Context();

    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");

    let Background_Color_and_Grid_Attributes: CSSProperties =   {   
                                                                    ...Background_Color,  
                                                                    ...Grid_Attributes, 
                                                                    // ...Column_Grid_Attributes,
                                                                    border: "2px solid #20036D"
                                                                };

    Column_Name = Column_Name as string
    let Div_ID = `${Column_Name.toLowerCase()}-row`;

    let CSS_of_Font_Awesome = {width: "30px", height: "30px"};

    let Testing = (Reference: any) => 
    {
        return Reference.current.getBoundingClientRect()

    }
    return  (
            <div id={ Div_ID } style={ Background_Color_and_Grid_Attributes } 
                onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                    <Render_Children>
                        <Span_of_Text />
                        {Column_Name == "Seller" ? <Hover_Icon ref={Reference_of_Seller} /> : null}
                        {/* <External_Website_Icons /> */}
                    </Render_Children>
            </div>
            );
};

const Hover_Icon = forwardRef<any>((props, ref) => 
(
    <FontAwesomeIcon icon={faCaretRight} ref={ref} {...props} />
))
;