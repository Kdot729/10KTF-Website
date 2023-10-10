import { CSSProperties } from "react"
import { Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";
import { External_Website_Icons } from "./icons_for_text/keccak256_icons/external_website_icons";
import { useGrid } from "../../../../custom_hooks/hover_effects";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

export function Icon_Container()
{
    let [ SVG_Display, Set_SVG_Display ] = useState(true)
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);
    let { Column_Name } = Get_Hover_Context();

    let On_Mouse_Enter = () => {
        Display_Grid()
        Set_SVG_Display(false)
    }

    let On_Mouse_Leave = () => {
        Hide_Grid()
        Set_SVG_Display(true)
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
                            backgroundColor: "#E6E4EC",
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

    let Div_for_SVG = { width: "30px", height: "30px"}
    return  (<>
{            SVG_Display ?
            // <div onMouseEnter={ Display_Grid  } style={ Div_for_SVG }>
            <FontAwesomeIcon className="svg-of-arrow" icon={faArrowRight} onMouseEnter={ Display_Grid  } onMouseLeave={ Hide_Grid }/>
            // </div> 
            : null  }               
            {/* { 
            SVG_Display ?
            <svg 
                width="20px" height="20px" viewBox="0 0 0.375 0.375" version="1.1" id="triangle" xmlns="http://www.w3.org/2000/svg" 
                transform="matrix(6.123233995736766e-17,1,-1,6.123233995736766e-17, 25, 2.5)">
                <path onMouseEnter={ On_Mouse_Enter } id="path21090-9" d="M0.188 0.05c-0.007 0 -0.012 0.004 -0.015 0.01l-0.146 0.238C0.025 0.3 0.025 0.304 0.025 0.308c0 0.013 0.01 0.017 0.017 0.017h0.29c0.01 0 0.017 -0.004 0.017 -0.017 0 -0.004 0 -0.006 -0.002 -0.01l-0.144 -0.238C0.201 0.054 0.195 0.05 0.188 0.05z"/>
            </svg> : null 
            } */}
            { Boolean_of_Display ?  <div style={CSS_of_Div} onMouseEnter={ Display_Grid  } onMouseLeave={ Hide_Grid }>
                                                    <External_Website_Icons />
                                                </div> : null}
            </>   

            );
};