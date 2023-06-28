import Arrow_Grid from "./grids/arrow"
import Tool_Grid from "./grids/tool"
import Collection1_Grid from "./grids/collection1"
import Collection2_Grid from "./grids/collection2"
import Collection3_Grid from "./grids/collection3"
import Misc_Grid from "./grids/misc"
import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";
import Images_Generator from "./images_generator"
import "../../../styles/main.css"


export default function Sidebar(properties: any)
{
    let Sidebar_Reference = useRef(null)

    // const InputText = React.forwardRef((props, ref) => (
    // <input ref={ref} {...props} />
    // ));

    return(
       <div ref={Sidebar_Reference} id="sidebar" className="collapsed-sidebar">
        <Arrow_Grid />
        <Tool_Grid />
        <Collection1_Grid />
        <Collection2_Grid />
        <Collection3_Grid />
        <Misc_Grid />
        



       
       </div>

    )


}


