import { useState, useRef, ReactNode } from "react";

export default function Parent_of_Grid(properties: any)
{

    console.log(properties)
    let Element_Reference = useRef(null)
    let [Element_ClassName, Set_Element_ClassName] = useState(true)

    let Set_Element_ClassName_Arrow_Function = () => 
                                            {
                                                console.log(Element_Reference.current.id)
                                                Set_Element_ClassName(!Element_ClassName)
                                            }

    let Conditional_Statement_for_ClassName = `${Element_ClassName ? "collapsed": "expanded"}-${properties.property}`

    return (
        <div ref={Element_Reference} id={properties.property} className={Conditional_Statement_for_ClassName} onClick={Set_Element_ClassName_Arrow_Function}>
            {properties.children}
        </div>
        )
}