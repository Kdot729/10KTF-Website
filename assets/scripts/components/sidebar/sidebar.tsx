import Arrow_Grid from "./arrow_grid"
import Tool_Grid from "./tool_grid"
export default function Sidebar()
{
    this.state= {Sizing: "collapsed"}

    return(
       <div id="sidebar" className="collapsed-sidebar">
        <Arrow_Grid />
        <Tool_Grid />


       
       </div>

    )


}

