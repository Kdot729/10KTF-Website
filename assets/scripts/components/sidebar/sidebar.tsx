import { Outlet } from "react-router-dom"
import { NFT_Categories } from "./nft_categories"

export default function Sidebar_Container(): JSX.Element
{
    return  (
            <div id="sidebar-container" className="sidebar-images-grid">
                <NFT_Categories />
                <Outlet />
            </div>
            );
};