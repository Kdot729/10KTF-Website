import NFTs from "./stockroom_header";
import { useGrid } from "../data/custom_hook";

export function NFTs_in_Category1(properties: any)
{
    let { placeholder } = properties;

    let [isToggle, {
		setToggle,
		Display_Grid,
		Hide_Grid
	  }] = useGrid(false);

    let Horiztonal_Bar_Grid = {
        display: "grid",
        gridColumn: `2 / span ${3}`,
        gridRow: "1 / span 4",
        gridTemplateRows: `repeat(3, 50px)`,
        gridTemplateColumns: `repeat(${3}, 150px)`,
        backgroundColor: "blue",
        zIndex: "1"
    }

//CSS Look up @sidebar-hover-effects to see the CSS affecting this span
    return  (<div className="nfts-in-category" style={Horiztonal_Bar_Grid} onMouseEnter={ Hide_Grid }> 
                <NFTs NFTs_in_category={ placeholder } /> 
            </div>
            )
}