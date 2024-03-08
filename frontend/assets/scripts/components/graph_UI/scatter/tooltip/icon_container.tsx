import { External_Website_Icons } from "./icons_for_text/external_website_icons";
import { useGrid } from "../../../../custom_hooks/hover_effects";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

export function Icon_Container()
{
    let [{Display_Grid, Hide_Grid}, Boolean_of_Display] = useGrid(false);

    return  (
            <>
            <FontAwesomeIcon className="svg-of-arrow" icon={faArrowRight} onMouseEnter={ Display_Grid  } onMouseLeave={ Hide_Grid }/>              
            { 
                Boolean_of_Display ? 
                <div className="icon-container" onMouseEnter={ Display_Grid  } onMouseLeave={ Hide_Grid }>
                                <External_Website_Icons />
                </div> : null
            }
            </>   
            );
};