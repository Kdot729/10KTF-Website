import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
import { useState, useRef } from "react";
export default function Arrow_Grid()
{
    let Arrow_Icon = useRef()

    const [icons, setIcon] = useState(faAnglesRight);


    let setIcon_Arrow_Function = (event: any) => {
                                        let Current_Icon = event.currentTarget.getAttribute("data-icon")
                                        if (Current_Icon == "angles-right")
                                        {setIcon(faAnglesLeft)}

                                        else if (Current_Icon == "angles-left")
                                        {setIcon(faAnglesRight)}

                                        }


    function Testing()
    {
        console.log(Arrow_Icon.current)
    }

    return(
            <div id="arrow-header" className="collapsed-arrow-header">
                <button id="arrow-button" className="button-style">
                <FontAwesomeIcon ref={Arrow_Icon} icon={icons} id="arrow" className="arrow-sizing" onClick={setIcon_Arrow_Function}/> 
                    {/* <i id="arrow" className="fas fa-angles-right arrow-sizing"></i> */}
                </button> 
                <span className="stockroom-text" style={{display: "none"}}>Collapse</span>
            </div>
        )
}