import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector"
import Arrow_Grid from "../grids/arrow"
import Tool_Grid from "../grids/tool"
import Collection1_Grid from "../grids/collection1"
import Collection2_Grid from "../grids/collection2"
import Collection3_Grid from "../grids/collection3"
import Misc_Grid from "../grids/misc"
import { Outlet } from "react-router-dom"

export default function Sidebar_Container(): JSX.Element
{

    let style = {
        display: "grid",
        gridColumn: `1 / span 1`,
        gridRow: "1 / span 5",
        gridTemplateRows: "repeat(5, 50px)",
        gridTemplateColumns: "50px"
    }

    return(
            <div id="sidebar-container" style={style}>
                {/* <Arrow_Grid /> */}
                 <Tool_Grid />
                <Collection1_Grid />
                {/* <Collection2_Grid />
                <Collection3_Grid />
                <Misc_Grid />
                <Outlet /> */}
            </div>
    )


}