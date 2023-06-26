import { useState, useRef, ReactNode } from "react";
import Properties_of_Parent_Grid from "../../type_casting/sidebar_components"
// import Vertical_Part from "./vertical_part"
// import Stockroom_Header from "./stockroom_header";
export default function Parent_of_Grid(properties: Properties_of_Parent_Grid )
{

    let Parent_Grid_Reference = useRef(null)
    let [Parent_Grid_ClassName, Set_Parent_Grid_ClassName] = useState(true)

    let Set_Parent_Grid_ClassName_Arrow_Function = () => 
                                            {
                                                Set_Parent_Grid_ClassName(!Parent_Grid_ClassName)
                                            }


    let Conditional_Statement_for_ClassName = `${Parent_Grid_ClassName ? "collapsed": "expanded"}`
    let Type_of_Grid = `${properties.grid_type}-grid`
    let Grid_ClassName = `${Conditional_Statement_for_ClassName}-${Type_of_Grid}`
    
    return (
        <div ref={Parent_Grid_Reference} id={properties.grid_type} className={Grid_ClassName} onClick={Set_Parent_Grid_ClassName_Arrow_Function}>
            {properties.children}
        </div>
        )
}