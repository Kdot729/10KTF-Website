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


    let CSS_of_Div =    {
                            // transform: `translate(0px, -30px)`,
                            display: "grid",
                            gridColumn: "1 / span 1",
                            gridTemplateColumns: "repeat(4, 30px)",
                            gridRow: "1 / span 1",
                            gridTemplateRows: "repeat(2, 30px)",
                            position: "absolute",
                            // left: "270px",
                            // top: "90px",
                            width: "120px",
                            height: "60px",
                            backgroundColor: "red",
                            // overflow: "visible",
                        } as CSSProperties;

    switch (Column_Name)
    {
        case "Seller":
            CSS_of_Div.transform = `translate(267px, -30px)`;
            break;
        case "Buyer":
            CSS_of_Div.transform = `translate(267px, 0px)`;
            break;
    };

    return  (
            <>
            {   
                SVG_Display ?
                <FontAwesomeIcon className="svg-of-arrow" icon={faArrowRight} onMouseEnter={ Display_Grid  } onMouseLeave={ Hide_Grid }/> : 
                null  
            }               
            { 
                Boolean_of_Display ?  
                <div style={CSS_of_Div} onMouseEnter={ Display_Grid  } onMouseLeave={ Hide_Grid }>
                                <External_Website_Icons />
                </div> : null
            }
            {/* <div style={CSS_of_Div} onMouseEnter={ Display_Grid  } onMouseLeave={ Hide_Grid }>
                                <External_Website_Icons />
                </div> */}
            </>   
            );
};