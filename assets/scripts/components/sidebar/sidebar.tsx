import { Outlet } from "react-router-dom"
import { NFT_Categories } from "./nft_categories"
import { Override_Root_CSS_Overflow_to_Visible } from "../../type_annotations/overflow_css";

export default function Sidebar_Container(): JSX.Element
{
    let Overridng_Root_CSS_of_Overflow: Override_Root_CSS_Overflow_to_Visible = { overflow: "visible" };

    return  (
            <div style={ Overridng_Root_CSS_of_Overflow } id="sidebar-container" className="sidebar-images-grid">
                <NFT_Categories />
                <Outlet />
            </div>
            );
};