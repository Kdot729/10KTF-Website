import Arrow_Grid from "./arrow"
import Tool_Grid from "./tool"
import Collection1_Grid from "./collection1"
import Collection2_Grid from "./collection2"
import Collection3_Grid from "./collection3"
import Misc_Grid from "./misc"
import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";
import "../../../styles/main.css"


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