import { CSSProperties } from "react"
import { External_Website_Icons } from "./icons_for_text/keccak256_icons/external_website_icons";
import { useGrid } from "../../../../custom_hooks/hover_effects";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

export function Icon_Container()
{
    let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

    let CSS_of_Div =    {
                            transform: `translate(267px, 0px)`,
                            display: "grid",
                            gridColumn: "1 / span 1",
                            gridTemplateColumns: "repeat(4, 30px)",
                            gridRow: "1 / span 1",
                            gridTemplateRows: "repeat(2, 30px)",
                            position: "absolute",
                            width: "120px",
                            height: "60px",
                            backgroundColor: "red"
                        } as CSSProperties;

    return  (
            <>
            <FontAwesomeIcon className="svg-of-arrow" icon={faArrowRight} onMouseEnter={ Display_Grid  } onMouseLeave={ Hide_Grid }/>              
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