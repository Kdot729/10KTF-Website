import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
import { useState, useRef } from "react";
import Parent_of_Grid from '../parent_of_grid';

import { useSelector, useDispatch } from 'react-redux';
import { Expand, Collapse } from '../../redux/sidebar_slices';

export default function Arrow_Grid()
{

    let dispatch = useDispatch();

    let Arrow_Icon_Reference = useRef(null)
    let [Arrow_Icon, Set_Arrow_Icon] = useState(faAnglesRight);

    //Important "dispatch" needs to be call in this functioni because once the arrow's class changes. The rest of the sidebar classes will change
    let Set_Arrow_Icon_Arrow_Function = () => 
    {
        let Current_Icon = Arrow_Icon_Reference.current.dataset.icon
        if (Current_Icon == "angles-right")
        {
            Set_Arrow_Icon(faAnglesLeft);
            dispatch(Expand());  
        }

        else if (Current_Icon == "angles-left")
        {
            Set_Arrow_Icon(faAnglesRight);
            dispatch(Collapse());
        }

    }

    return(
            <Parent_of_Grid grid_type="arrow">
                <button id="arrow-button" className="button-style">
                    <FontAwesomeIcon ref={Arrow_Icon_Reference} icon={Arrow_Icon} id="arrow" className="arrow-sizing" onClick={Set_Arrow_Icon_Arrow_Function}/> 
                </button> 
                <span className="stockroom-text">Collapse</span>
            </Parent_of_Grid> 
        )
}

