import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
import { useState, useRef, MouseEvent, useEffect } from "react";

export default function Arrow_Grid()
{
    let Arrow_Icon_Reference = useRef(null)
    let [Arrow_Icon, Set_Arrow_Icon] = useState(faAnglesRight);

    let Set_Arrow_Icon_Arrow_Function = () => 
    {
        console.log(Arrow_Icon_Reference.current.className)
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

    let Arrow_Header_Reference = useRef(null)
    let [Arrow_Header_ClassName, Set_Arrow_Header_ClassName] = useState(false)

    let Set_Arrow_Header_ClassName_Arrow_Function = () => 
                                            {
                                                Set_Arrow_Header_ClassName(!Arrow_Header_ClassName)
                                            }


    useEffect(() => 
    {
        ;
    }, [Arrow_Icon])
    




    return(
            <div id="arrow-header" className={Arrow_Header_ClassName ? "collapsed-arrow-header": "expanded-arrow-header"} onClick={Set_Arrow_Header_ClassName_Arrow_Function}>
                <button id="arrow-button" className="button-style">
                    <FontAwesomeIcon ref={Arrow_Icon_Reference} icon={Arrow_Icon} id="arrow" className="arrow-sizing" onClick={Set_Arrow_Icon_Arrow_Function}/> 
                </button> 
                <span className="stockroom-text" style={{display: "none"}}>Collapse</span>
            </div>
        )
}