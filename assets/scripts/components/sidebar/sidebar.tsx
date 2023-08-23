import { Outlet } from "react-router-dom"
import { NFT_Categories } from "./nft_categories"

export default function Sidebar_Container(): JSX.Element
{
    let Sidebar_Style = {
        display: "grid",
        gridColumn: `1 / span 1`,
        gridAutoRows: "50px",
        gridTemplateColumns: "50px"
    }

    return  (
            <div id="sidebar-container" style={ Sidebar_Style }>
                <NFT_Categories />
                <Outlet />
            </div>
            );
};