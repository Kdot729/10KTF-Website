import Arrow_Grid from "./arrow_grid"
import Tool_Grid from "./tool_grid"
import Collection1_Grid from "./collection1_grid"
import Collection2_Grid from "./collection2_grid"
import Collection3_Grid from "./collection3_grid"
import Misc_Grid from "./misc_grid"
import {createContext, useContext, useState} from "react";
import Images_Generator from "./images_generator"
import "../../../styles/main.css"


export default function Sidebar()
{


    return(
       <div id="sidebar" className="collapsed-sidebar">
        <Arrow_Grid />

        <Tool_Grid />
        <Collection1_Grid />
        <Collection2_Grid />
        <Collection3_Grid />
        {/* <Misc_Grid /> */}



       
       </div>

    )


}


