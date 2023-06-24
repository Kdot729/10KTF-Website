import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
import { useState, useRef, MouseEvent } from "react";
export default function Arrow_Grid()
{
    let Arrow_Icon_Reference = useRef(null)

    const [Arrow_Icon, Set_Arrow_Icon] = useState(faAnglesRight);


    let Set_Arrow_Icon_Arrow_Function = () => {
                                        // console.log(Arrow_Icon_Reference.current.dataset)
                                        let Current_Icon = Arrow_Icon_Reference.current.dataset.icon
                                        if (Current_Icon == "angles-right")
                                        {
                                            Set_Arrow_Icon(faAnglesLeft)
                                        }

                                        else if (Current_Icon == "angles-left")
                                        {
                                            Set_Arrow_Icon(faAnglesRight)
                                        }

                                        }



    return(
            <div id="arrow-header" className="collapsed-arrow-header">
                <button id="arrow-button" className="button-style">
                <FontAwesomeIcon ref={Arrow_Icon_Reference} icon={Arrow_Icon} id="arrow" className="arrow-sizing" onClick={Set_Arrow_Icon_Arrow_Function}/> 
                    {/* <i id="arrow" className="fas fa-angles-right arrow-sizing"></i> */}
                </button> 
                <span className="stockroom-text" style={{display: "none"}}>Collapse</span>
            </div>
        )
}