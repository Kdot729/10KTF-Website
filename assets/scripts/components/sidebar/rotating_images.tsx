import Images_Generator from "./images_generator"
import { useEffect, useState } from "react";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import { Text_Under_Image } from "./text_under_image";
import { useGrid } from "../data/custom_hook";
import NFTs from "./stockroom_header";

export default function Rotating_Images(properties: any): JSX.Element
{


	let { NFTs_in_category, word_for_span } = properties
	let Images_URL = Images_Generator();

	//TODO Need to look at the actual. If images change every X seconds, we can get rid of the arrow button.
	let [Current_Index, Set_Current_Index] = useState(0);

	let [Display_for_Category_Text, Set_Display_for_Category_Text] = useState(false);

	let [Display_for_Horizontal_Bar, Set_Display_for_Horizontal_Bar] = useState(false);

	useEffect(() => 
	{
		let Timer_Until_Image_Changes = setInterval(() => 
		{
		let Length_of_Array = NFTs_in_category.length - 1;

		let Conditional_Statement = (Previous_Index: number): number => (Previous_Index == Length_of_Array ? 0 : Previous_Index + 1);
		Set_Current_Index(Conditional_Statement);

	}, 10000);
	return () => 
	{
		//Note Cleans up the timer
		clearInterval(Timer_Until_Image_Changes);
	};

	}, []);

	const [isToggle, , {
		setToggle,
		setTrue,
		setFalse,
	  }] = useGrid(false);
	//TODO Create custom for the grid, so it's reusable
	let Display_Grid = () => { 
								Set_Display_for_Category_Text(true)
								Set_Display_for_Horizontal_Bar(true) 
							};

	let Hide_Grid = () => { Set_Display_for_Category_Text(false) 
								Set_Display_for_Horizontal_Bar(false)
							};

	let Disable_Text = () => { Set_Display_for_Category_Text(false) };
	
	let Current_NFT_in_Rotation = NFTs_in_category[Current_Index];
	let Rendered_Image = Images_URL[Current_NFT_in_Rotation];

	let Text_for_Category = <>
							<div className="div-holding-span-for-text" onMouseEnter={ Hide_Grid }>
								{/* CSS Look up @Category-Span to see the CSS affecting this span */}
								<span>{ word_for_span }</span>
							</div>
							</>

	let Text_Under_Image = Display_for_Category_Text ? Text_for_Category : null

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
	let NFTs_in_Category =  <div className="nfts-in-category" style={Horiztonal_Bar_Grid} onMouseEnter={ Disable_Text }> 
								<NFTs NFTs_in_category={ NFTs_in_category} /> 
							</div>


	let NFT_Bar = Display_for_Horizontal_Bar ? NFTs_in_Category : null

	return (
			//TODO Maybe move the onMouse stuff to the img?
			<div className="div-for-changing-images" onMouseEnter={ Display_Grid }
				onMouseLeave={ Hide_Grid }>  
				<img src={ Rendered_Image } className="stockroom-images" alt={ Current_NFT_in_Rotation }/>
				{/* The div above "div-for-changing-images" has has a z index of 1 */}
				{ NFTs_in_Category }	
				{ Text_Under_Image }				
			</div>);
}