import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";



export default function Grid_Container(properties: any)
{
    let Sidebar_Reference = useRef(null)


    // const InputText = React.forwardRef((props, ref) => (
    // <input ref={ref} {...props} />
    // ));

    return(
        <div ref={Sidebar_Reference} id="sidebar" className="collapsed-sidebar">
            {properties.children}
        </div>

    )


}