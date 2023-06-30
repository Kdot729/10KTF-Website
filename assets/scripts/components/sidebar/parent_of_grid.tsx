import { useState, useRef, ReactNode, useEffect } from "react";
import Properties_of_Parent_Grid from "../../type_casting/sidebar_components"
import { useSelector, useDispatch } from 'react-redux';
// import Vertical_Part from "./vertical_part"
// import Stockroom_Header from "./stockroom_header";
export default function Parent_of_Grid(properties: any )
{

    let Parent_Grid_Reference = useRef(null)

    let Class_Name = useSelector(
        (state: any): any => 
        {
            // console.log("In Arrow Grid", state.Change.Class_Name)
            return state.Change.Class_Name
        })

    let Implemented_Class_Name = `${Class_Name}-${properties.grid_type}-grid`

    useEffect(() => 
            { 

                console.log(Implemented_Class_Name);
            }, 
                [Class_Name]
            )

    return (
            <div id={properties.grid_type} className={Implemented_Class_Name}>
                {properties.children}
            </div>
        )
}