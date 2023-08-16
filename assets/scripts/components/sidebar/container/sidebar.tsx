import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector"
import Arrow_Grid from "../grids/arrow"
import { Outlet } from "react-router-dom"
import { Category } from "../grids/testing"
export default function Sidebar_Container(): JSX.Element
{

    let style = {
        display: "grid",
        gridColumn: `1 / span 1`,
        gridAutoRows: "50px",
        gridTemplateColumns: "50px",
        zIndex: "-1"
    }

    return(
            <div id="sidebar-container" style={style}>
                {/* <Arrow_Grid /> */}
                <Category />
                <Outlet />
            </div>
    )


}