import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
import { useState, useRef } from "react";
import Category_Container from '../container/category';

import { useDispatch } from 'react-redux';
import { Expand, Collapse } from '../../redux/sidebar_slices';

export default function Arrow_Grid(): JSX.Element
{

    let dispatch = useDispatch();

    let Arrow_Icon_Reference = useRef(null);
    let [Arrow_Icon, Set_Arrow_Icon] = useState(faAnglesRight);

    //Note "dispatch" needs to be call in this function because once the arrow's class changes. The rest of the sidebar's classes will change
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

    };

    //TODO NEed to remove the svg when clicked or everything will render over each other. Do this after rendering graph from the JSX. Might fix it because the page would reload everytime after a click
    return(
            <Category_Container category_of_grid="arrow">
                <button id="arrow-button" className="button-style">
                    <FontAwesomeIcon ref={Arrow_Icon_Reference} icon={Arrow_Icon} id="arrow" className="arrow-sizing" onClick={Set_Arrow_Icon_Arrow_Function}/> 
                </button> 
                <span className="stockroom-text">Collapse</span>
            </Category_Container> 
        );
}

