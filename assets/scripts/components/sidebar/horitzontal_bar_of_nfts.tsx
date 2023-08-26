import { Specific_NFT } from "./nft/specific_nft";
import { useGrid } from "../data/custom_hook";
import { Get_NFTs_in_Category } from "../data/custom_hook";

//TODO Remove this component. It seems redundant
export function Horizontal_Bar_of_NFTs()
{
    let NFTs_in_Category = Get_NFTs_in_Category();
  
    let Amount_of_NFTs_in_Category = NFTs_in_Category.length
    let [isToggle, { setToggle, Display_Grid, Hide_Grid} ] = useGrid(false);

    let Horiztonal_Bar_Grid =	{
									display: "grid",
									gridColumn: `2 / span ${Amount_of_NFTs_in_Category}`,
									gridRow: "1 / span 1",
									gridTemplateColumns: `repeat(${Amount_of_NFTs_in_Category}, 150px)`,
									gridTemplateRows: "50px",

									//Note Need z-index of 1 because it needs to go over the graph background color
									zIndex: "1"
								}


    let NFT_in_Category = NFTs_in_Category.toString().replaceAll(",", "-");
	
	let ID_of_Category = `${NFT_in_Category}-horizontal-bar`;

	//Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
    return  (
				<div id={ ID_of_Category } style={Horiztonal_Bar_Grid} onMouseEnter={Display_Grid} onMouseLeave={ Hide_Grid }> 
					<Specific_NFT /> 
				</div>
            )
}