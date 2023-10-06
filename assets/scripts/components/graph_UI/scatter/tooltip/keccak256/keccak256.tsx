import { CSSProperties } from "react";
import { useBackground_Color, useGrid } from "../../../../../custom_hooks/hover_effects";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Render_Children } from "../children";
import { Span_of_Text } from "../span_of_text";
import { Icon_Container } from "../icon_container";
import { FontAwesomeIcon, FontAwesomeIconProps } from '@fortawesome/react-fontawesome'
import { faCaretRight } from '@fortawesome/free-solid-svg-icons'
import { useRef, forwardRef, useState } from "react";
import { FontawesomeObject } from "@fortawesome/fontawesome-svg-core";

export function Keccak256()
{

    let [ SVG_Display, Set_SVG_Display ] = useState(true)
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);
    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");
    
    let Grid_Attributes =   {
                                display: "grid",
                                gridAutoRows: "1 / span 1",
                                gridColumn: "1 / span 1",
                                gridTemplateColumns: "55px 185px 30px",
                                overflow: "visible"
                            } as CSSProperties;

    let { Column_Name } = Get_Hover_Context();

    let Background_Color_and_Grid_Attributes: CSSProperties =   {   
                                                                    ...Background_Color,  
                                                                    ...Grid_Attributes, 
                                                                    // ...Column_Grid_Attributes,
                                                                    border: "2px solid #20036D"
                                                                };

    Column_Name = Column_Name as string
    let Div_ID = `${Column_Name.toLowerCase()}-row`;

    let CSS_of_Font_Awesome = {width: "30px", height: "30px"};

    let CSS_SVG_Style = { overflow: "visible"}

    let Testing_On_Mouse_Enter = () => {
                                            Display_Grid()
                                            Set_SVG_Display(false)
                                        }
    return  (
            <div id={ Div_ID } style={ Background_Color_and_Grid_Attributes } 
                onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                    <Render_Children>

                        <Span_of_Text />
                        {/*Note 265, -15 are the x and y, respectively in the transform*/}
                        {/* { SVG_Display ?
                        <svg onMouseEnter={ Testing_On_Mouse_Enter }
                            width="20px" height="20px" viewBox="0 0 0.375 0.375" version="1.1" id="triangle" xmlns="http://www.w3.org/2000/svg" 
                            xmlns:xlink="http://www.w3.org/1999/xlink" transform="matrix(6.123233995736766e-17,1,-1,6.123233995736766e-17, 25, 2.5)">
                            <path id="path21090-9" d="M0.188 0.05c-0.007 0 -0.012 0.004 -0.015 0.01l-0.146 0.238C0.025 0.3 0.025 0.304 0.025 0.308c0 0.013 0.01 0.017 0.017 0.017h0.29c0.01 0 0.017 -0.004 0.017 -0.017 0 -0.004 0 -0.006 -0.002 -0.01l-0.144 -0.238C0.201 0.054 0.195 0.05 0.188 0.05z"/>
                        </svg> : null }
                        {Boolean_of_Display ? <Icon_Container /> : null} */}
                        <Icon_Container />
                    </Render_Children>
            </div>
            );
};

//Note This svg will the triangle that's inside the row which is trigerred when you over the triangle that's outside the row
{/* <svg width="20px" height="20px" viewBox="0 0 0.375 0.375" version="1.1" id="triangle" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" transform="matrix(-1.8369701987210297e-16,-1,1,-1.8369701987210297e-16,0,0)">
<path id="path21090-9" d="M0.188 0.05c-0.007 0 -0.012 0.004 -0.015 0.01l-0.146 0.238C0.025 0.3 0.025 0.304 0.025 0.308c0 0.013 0.01 0.017 0.017 0.017h0.29c0.01 0 0.017 -0.004 0.017 -0.017 0 -0.004 0 -0.006 -0.002 -0.01l-0.144 -0.238C0.201 0.054 0.195 0.05 0.188 0.05z"></path>
</svg> */}