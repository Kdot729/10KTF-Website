import { CSSProperties } from "react"
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";
import { External_Website_Icons } from "./icons_for_text/keccak256_icons/external_website_icons";
import { useGrid } from "../../../../custom_hooks/hover_effects";
import { useState } from "react";

export function Icon_Container()
{
    let [ SVG_Display, Set_SVG_Display ] = useState(true)
    let [ SVG_Display_2, Set_SVG_Display_2 ] = useState(false)
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);
    let { Column_Name } = Get_Hover_Context();

    let Testing_On_Mouse_Enter = () => {
        Display_Grid()
        Set_SVG_Display(false)
    }

    let Testing_On_Mouse_Enter_2 = () => {
        Hide_Grid()
        Set_SVG_Display_2(true)
    }

    let CSS_of_Div =    {
                            // transform: `translate(0px, -30px)`,
                            display: "grid",
                            gridColumn: "1 / span 1",
                            gridTemplateColumns: "repeat(4, 30px)",
                            gridRow: "1 / span 1",
                            gridTemplateRows: "repeat(2, 30px)",
                            position: "absolute",
                            left: "270px",
                            top: "90px",
                            width: "120px",
                            height: "60px",
                            backgroundColor: "blue",
                            overflow: "visible"
                        } as CSSProperties;

    switch (Column_Name)
    {
        case "Seller":
            CSS_of_Div.transform = `translate(0px, -30px)`;
            break;
        case "Buyer":
            CSS_of_Div.transform = `translate(0px, 0px)`;
            break;
    };

    return  (<>                        
            { 
            SVG_Display ?
            <svg onMouseEnter={ Testing_On_Mouse_Enter }
                width="20px" height="20px" viewBox="0 0 0.375 0.375" version="1.1" id="triangle" xmlns="http://www.w3.org/2000/svg" 
                transform="matrix(6.123233995736766e-17,1,-1,6.123233995736766e-17, 25, 2.5)">
                <path id="path21090-9" d="M0.188 0.05c-0.007 0 -0.012 0.004 -0.015 0.01l-0.146 0.238C0.025 0.3 0.025 0.304 0.025 0.308c0 0.013 0.01 0.017 0.017 0.017h0.29c0.01 0 0.017 -0.004 0.017 -0.017 0 -0.004 0 -0.006 -0.002 -0.01l-0.144 -0.238C0.201 0.054 0.195 0.05 0.188 0.05z"/>
            </svg> : null 
            }
            { SVG_Display_2 ?           
            <svg onMouseEnter={ Testing_On_Mouse_Enter }
                width="20px" height="20px" viewBox="0 0 0.375 0.375" version="1.1" id="triangle" xmlns="http://www.w3.org/2000/svg" 
                transform="matrix(6.123233995736766e-17,1,-1,6.123233995736766e-17, 25, 2.5)">
                <path id="path21090-9" d="M0.188 0.05c-0.007 0 -0.012 0.004 -0.015 0.01l-0.146 0.238C0.025 0.3 0.025 0.304 0.025 0.308c0 0.013 0.01 0.017 0.017 0.017h0.29c0.01 0 0.017 -0.004 0.017 -0.017 0 -0.004 0 -0.006 -0.002 -0.01l-0.144 -0.238C0.201 0.054 0.195 0.05 0.188 0.05z"/>
            </svg> : null 
            }
            { Boolean_of_Display ?  <div style={CSS_of_Div} onMouseLeave={ Testing_On_Mouse_Enter_2 }>
                                                    <External_Website_Icons />
                                                </div> : null}
            </>   

            );
};