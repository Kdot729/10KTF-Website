import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";
import { useSelector, useDispatch } from 'react-redux';


export default function Sidebar_Container(properties: any)
{

    let Class_Name = useSelector(
        (state: any): any => 
        {
            // console.log("In Arrow Grid", state.Change.Class_Name)
            return state.Change.Class_Name
        })


    return(
        <div id="sidebar" className={`${Class_Name}-sidebar`}>
            {properties.children}
        </div>

    )


}