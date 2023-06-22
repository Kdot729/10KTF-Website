import Arrow_Grid from "./arrow_grid"
import Tool_Grid from "./tool_grid"
import {useState} from "react";
import "../../../styles/main.css"
export default function Sidebar()
{
    // this.state= {Sizing: "collapsed"}

    // let Change_Sidebar_Size = () => 
    //                             {
    //                                this.setState({color: "expanded"});
    //                             }

    return(
       <div id="sidebar" className="collapsed-sidebar">
        <Arrow_Grid />
        <Tool_Grid />


       
       </div>

    )


}

