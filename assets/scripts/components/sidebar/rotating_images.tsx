import Images_Generator from "./images_generator"
import { useEffect, useState } from "react";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import { Text_Under_Image } from "./text_under_image";
import { useGrid } from "../data/custom_hook";
import { NFTs_in_Category1 } from "./nfts_in_category";


export function Rotating_Image(properties: any)
{
	//TODO Need to look at the actual. If images change every X seconds, we can get rid of the arrow button.
	let [Current_Index, Set_Current_Index] = useState(0);

	let { NFTs_in_category } = properties;
	let Images_URL = Images_Generator();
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


	let Current_NFT_in_Rotation = NFTs_in_category[Current_Index];
	let Rendered_Image = Images_URL[Current_NFT_in_Rotation];

	return <img src={ Rendered_Image } className="stockroom-images" alt={ Current_NFT_in_Rotation } />
}