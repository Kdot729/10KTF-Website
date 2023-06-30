import { useState, useRef, ReactNode, useEffect } from "react";
import Properties_of_Parent_Grid from "../../type_casting/sidebar_components"
import { useSelector, useDispatch } from 'react-redux';
import { Expand, Collapse } from "../redux/sidebar_slices"

export default function Parent_of_Grid(properties: any )
{



    Configure_Text_for_Span_Element(properties.grid_type)
 

    let Class_Name = useSelector(
        (state: any): any => 
        {
            return state.Change.Class_Name
        })

    let Implemented_Class_Name = `${Class_Name}-${properties.grid_type}-grid`

    return (
            <div id={properties.grid_type} className={Implemented_Class_Name}>
                {properties.children}
            </div>
        )
}

function Configure_Text_for_Span_Element(text: string): string
{
    let Last_Character = text.charAt(text.length - 1);
    console.log(text, Last_Character)

    return Last_Character
}