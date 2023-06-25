import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
import { useState, useRef, MouseEvent, useEffect } from "react";
import Parent_of_Grid from './parent_of_grid';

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
    let [Arrow_Header_ClassName, Set_Arrow_Header_ClassName] = useState(true)

    let Set_Arrow_Header_ClassName_Arrow_Function = () => 
                                            {
                                                // console.log(Arrow_Header_Reference.current.id)
                                                Set_Arrow_Header_ClassName(!Arrow_Header_ClassName)
                                            }

    let Conditional_Statement_for_ClassName = `${Arrow_Header_ClassName ? "collapsed": "expanded"}-arrow-header`

    useEffect(() => 
    {
        // Arrow_Header_Reference.current.className = Conditional_Statement_for_ClassName
        // console.log(Arrow_Header_Reference.current.className)
    }, [])
    

    function Testing()
    {
        return(<>
            <button id="arrow-button" className="button-style">
            <FontAwesomeIcon ref={Arrow_Icon_Reference} icon={Arrow_Icon} id="arrow" className="arrow-sizing" onClick={Set_Arrow_Icon_Arrow_Function}/> 
        </button> 
        <span className="stockroom-text">Collapse</span>
        </>
        )
    }


    return(
            <Parent_of_Grid property="arrow-header">

                <button id="arrow-button" className="button-style">
                    <FontAwesomeIcon ref={Arrow_Icon_Reference} icon={Arrow_Icon} id="arrow" className="arrow-sizing" onClick={Set_Arrow_Icon_Arrow_Function}/> 
                </button> 
                <span className="stockroom-text">Collapse</span>
            </Parent_of_Grid> 
            
            // <div ref={Arrow_Header_Reference} id="arrow-header" className={Conditional_Statement_for_ClassName} onClick={Set_Arrow_Header_ClassName_Arrow_Function}>
            //      <button id="arrow-button" className="button-style">
            //          <FontAwesomeIcon ref={Arrow_Icon_Reference} icon={Arrow_Icon} id="arrow" className="arrow-sizing" onClick={Set_Arrow_Icon_Arrow_Function}/> 
            //      </button> 
            //      <span className="stockroom-text">Collapse</span>
            //  </div> 
        )
}

