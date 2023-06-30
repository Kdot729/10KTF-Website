import { useState, useRef, ReactNode, useEffect } from "react";
import Properties_of_Parent_Grid from "../../type_casting/sidebar_components"
import { useSelector, useDispatch } from 'react-redux';
import { Expand, Collapse } from "../redux/sidebar_slices"

export default function Parent_of_Grid(properties: any )
{

    let dispatch = useDispatch();

    let Class_Name = useSelector(
        (state: any): any => 
        {
            console.log(state.Change.Class_Name)
            return state.Change.Class_Name
        })

    let Implemented_Class_Name = `${Class_Name}-${properties.grid_type}-grid`

    // useEffect(() => 
    //         { 
    //             if (Implemented_Class_Name.includes("collapsed"))
    //             {
    //                 console.log("Dispatch collapse");
    //                 dispatch(Collapse());
                    
    //             }
        
    //             else if (Implemented_Class_Name.includes("expanded"))
    //             {
    //                 console.log("Dispatch expanded");
    //                 dispatch(Expand());
    //             }


    //         }, 
    //             [[],Class_Name]
    //         )

    return (
            <div id={properties.grid_type} className={Implemented_Class_Name}>
                {properties.children}
            </div>
        )
}