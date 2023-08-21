import { Single_NFT } from "./single_nft";
import { useGrid } from "../data/custom_hook";
import { Get_NFTs_in_Category } from "../data/custom_hook";

export function Horizontal_Bar_of_NFTs()
{
    let NFTs_in_Category = Get_NFTs_in_Category();


    let Amount_of_NFTs = NFTs_in_Category.length
    let [isToggle, {
		setToggle,
		Display_Grid,
		Hide_Grid
	  }] = useGrid(false);

    let Horiztonal_Bar_Grid = {
        display: "grid",
        gridColumn: `2 / span ${Amount_of_NFTs}`,
        gridRow: "1 / span 1",
        gridTemplateColumns: `repeat(${Amount_of_NFTs}, 150px)`,
        backgroundColor: "blue",
        zIndex: "1"
    }

    //Note Might need a key for the div
    let Key_for_Category = NFTs_in_Category.toString().replaceAll(",", "-");

    //CSS Look up @sidebar-hover-effects to see the CSS affecting this span
    return  (<div className="nfts-in-category" style={Horiztonal_Bar_Grid} onMouseEnter={Display_Grid} onMouseLeave={ Hide_Grid }> 
                {/* <Single_NFT NFTs_in_category={ NFTs_in_Category } />  */}
            </div>
            )
}