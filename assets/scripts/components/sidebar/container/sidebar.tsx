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

    let Width_of_Grid = Selector_for_ClassName_for_Width_of_Sidebar();
    let ClassName = `${Width_of_Grid}-sidebar`;

    return(
            <div id="sidebar-container" className={ClassName}>
                <Arrow_Grid />
                <Tool_Grid />
                <Collection1_Grid />
                <Collection2_Grid />
                <Collection3_Grid />
                <Misc_Grid />
                <Outlet />
            </div>
    )


}