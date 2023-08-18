import NFTs from "./stockroom_header";
import { useGrid } from "../data/custom_hook";

export function NFTs_in_Category1(properties: any)
{
    let { placeholder } = properties;

    let Amount_of_NFTs = placeholder.length
    let [isToggle, {
		setToggle,
		Display_Grid,
		Hide_Grid
	  }] = useGrid(false);

    let Horiztonal_Bar_Grid = {
        display: "grid",
        gridColumn: `2 / span ${Amount_of_NFTs}`,
        gridRow: "1 / span 1",
        // gridTemplateRows: `repeat(3, 50px)`,
        gridTemplateColumns: `repeat(${Amount_of_NFTs}, 150px)`,
        backgroundColor: "blue",
        zIndex: "1"
    }

//CSS Look up @sidebar-hover-effects to see the CSS affecting this span
    return  (<div className="nfts-in-category" style={Horiztonal_Bar_Grid} onMouseLeave={ Hide_Grid }> 
                <NFTs NFTs_in_category={ placeholder } /> 
            </div>
            )
}