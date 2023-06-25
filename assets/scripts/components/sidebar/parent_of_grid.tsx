import { useState, useRef, ReactNode } from "react";

export default function Parent_of_Grid(properties: any)
{

    console.table(properties)
    let Parent_Grid_Reference = useRef(null)
    let [Parent_Grid_ClassName, Set_Parent_Grid_ClassName] = useState(true)

    let Set_Parent_Grid_ClassName_Arrow_Function = () => 
                                            {
                                                console.log(Parent_Grid_Reference.current.id)
                                                Set_Parent_Grid_ClassName(!Parent_Grid_ClassName)
                                            }


    let Conditional_Statement_for_ClassName = `${Parent_Grid_ClassName ? "collapsed": "expanded"}`
    let Type_of_Grid = `${properties.grid_type}-grid`
    let Implemented_ClassName = `${Conditional_Statement_for_ClassName}-${Type_of_Grid}`
    return (
        <div ref={Parent_Grid_Reference} id={properties.grid_type} className={Implemented_ClassName} onClick={Set_Parent_Grid_ClassName_Arrow_Function}>
            {properties.children}
        </div>
        )
}