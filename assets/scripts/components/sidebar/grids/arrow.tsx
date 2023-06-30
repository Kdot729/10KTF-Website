import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
import { useState, useRef, MouseEvent, useEffect } from "react";
import Parent_of_Grid from '../parent_of_grid';

import { useSelector, useDispatch } from 'react-redux';
import { Expand, Collapse } from '../../redux/sidebar_slices';

export default function Arrow_Grid()
{
    let Class_Name = useSelector(
                            (state: any): any => 
                            {
                                // console.log("In Arrow Grid", state.Change.Class_Name)
                                return state.Change.Class_Name
                            })

    let dispatch = useDispatch();

    let Arrow_Dispatch_Function = () => 
                                    {
                                        if (Class_Name == "Collapse")
                                        {dispatch(Expand())}
                                        if (Class_Name == "Expanded")
                                        {dispatch(Collapse())}

                                        // console.log(Class_Name)
                                    }

    let Arrow_Icon_Reference = useRef(null)
    let [Arrow_Icon, Set_Arrow_Icon] = useState(faAnglesRight);

    let Set_Arrow_Icon_Arrow_Function = () => 
    {
        let Current_Icon = Arrow_Icon_Reference.current.dataset.icon
        if (Current_Icon == "angles-right")
        {
            Set_Arrow_Icon(faAnglesLeft);
            // dispatch(Collapse());
            
        }

        else if (Current_Icon == "angles-left")
        {
            Set_Arrow_Icon(faAnglesRight);
            // dispatch(Expand());
        }

    }

    return(
            <Parent_of_Grid grid_type="arrow">
                <button id="arrow-button" className="button-style">
                    <FontAwesomeIcon ref={Arrow_Icon_Reference} icon={Arrow_Icon} id="arrow" className="arrow-sizing" onClick={Set_Arrow_Icon_Arrow_Function}/> 
                </button> 
                <span className="stockroom-text">{Class_Name}</span>
            </Parent_of_Grid> 
        )
}

