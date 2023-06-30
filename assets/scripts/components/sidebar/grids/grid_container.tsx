import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";
import { useSelector, useDispatch } from 'react-redux';


export default function Grid_Container(properties: any)
{
    let Sidebar_Reference = useRef(null)


    let Class_Name = useSelector(
        (state: any): any => 
        {
            // console.log("In Arrow Grid", state.Change.Class_Name)
            return state.Change.Class_Name
        })


    // useEffect(() => 
    //         { 

    //             console.log("In grid container");
    //         }, 
    //             [Class_Name]
    //         )

    return(
        <div ref={Sidebar_Reference} id="sidebar" className={`${Class_Name}-sidebar`}>
            {properties.children}
        </div>

    )


}