import { useState, useRef, ReactNode, useEffect } from "react";
import Properties_of_Parent_Grid from "../../type_casting/sidebar_components"
import { useSelector, useDispatch } from 'react-redux';
import { Expand, Collapse } from "../redux/sidebar_slices"

export default function Parent_of_Grid(properties: any )
{



    let Text = Configure_Text_for_Span_Element(properties.grid_type)
 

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
    let Capitalized_Text = text.charAt(0).toUpperCase() + text.slice(1)

    let Last_Character = Capitalized_Text.charAt(Capitalized_Text.length - 1);

    //Note Check if the last character of the text is a number
    if (+Last_Character)
    {
        let Index_to_Insert_Space = Capitalized_Text.lastIndexOf(Last_Character)
        let Word_Before_Space = Capitalized_Text.slice(0, Index_to_Insert_Space)
        let Number_After_Space = Capitalized_Text.slice(Index_to_Insert_Space)
        let Text_with_Space_Inserted = Word_Before_Space + " " +  Number_After_Space
        return Text_with_Space_Inserted
    }

    else
    {
        return Capitalized_Text
    }


}