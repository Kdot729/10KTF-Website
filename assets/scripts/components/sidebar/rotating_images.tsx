import Images_Generator from "./images_generator"
import { useEffect, useState } from "react";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import { Text_Under_Image } from "./text_under_image";
import { useGrid } from "../data/custom_hook";
import { NFTs_in_Category1 } from "./nfts_in_category";


export function Rotating_Images(properties: any): JSX.Element
{


	let { NFTs_in_category, category_name } = properties
	let Images_URL = Images_Generator();

	//TODO Need to look at the actual. If images change every X seconds, we can get rid of the arrow button.
	let [Current_Index, Set_Current_Index] = useState(0);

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

	let [isToggle, {
		Display_Grid,
		Hide_Grid,
		setToggle
	  }] = useGrid(false);

	let Current_NFT_in_Rotation = NFTs_in_category[Current_Index];
	let Rendered_Image = Images_URL[Current_NFT_in_Rotation];

	let Text_for_Category = <div className="div-holding-span-for-text" onMouseEnter={ Hide_Grid }>
	{/* CSS Look up @Category-Span to see the CSS affecting this span */}
	<span>{ category_name }</span>
</div>

	let Condition_for_Text_Under_Image = isToggle ? Text_for_Category : null

	let Condition_for_NFTs_in_Category1 = isToggle ? <NFTs_in_Category1 placeholder={NFTs_in_category}/>	 : null

	console.log(isToggle)
	// let NFT_Bar = isToggle ? NFTs_in_Category : null



	return (
			//TODO onMouse stuff might be moved to the div?
			<div className="div-for-changing-images"
			onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }>
				{/* onMouseLeave={ Hide_Grid } */}
				<img src={ Rendered_Image } className="stockroom-images" alt={ Current_NFT_in_Rotation } />
				{/* The div above "div-for-changing-images" has has a z index of 1 */}

				{/* {Condition_for_NFTs_in_Category1} */}
				{/* <NFTs_in_Category1 placeholder={NFTs_in_category}/>	 */}

				{ Condition_for_Text_Under_Image }				
				{/* <Text_Under_Image category_name={ category_name }/> */}
			</div>);
}