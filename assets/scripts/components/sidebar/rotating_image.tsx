import Images_Generator from "./images_generator"
import { useEffect, useState } from "react";
import { Get_NFTs_in_Category } from "../../custom_hooks/custom_hook";

export function Rotating_Image()
{
	let NFTs_in_Category  = Get_NFTs_in_Category();
	//TODO Need to look at the actual. If images change every X seconds, we can get rid of the arrow button.
	let [Current_Index, Set_Current_Index] = useState(0);

	let Images_URL = Images_Generator();
	useEffect(() => 
	{
		let Timer_Until_Image_Changes = setInterval(() => 
		{
			let Length_of_Array = NFTs_in_Category.length - 1;

			let Conditional_Statement = (Previous_Index: number): number => (Previous_Index == Length_of_Array ? 0 : Previous_Index + 1);

			Set_Current_Index(Conditional_Statement);
		}, 10000);
		
		return () => 
		{
			//Note Cleans up the timer
			clearInterval(Timer_Until_Image_Changes);
		};

	}, []);


	let Current_NFT_in_Rotation = NFTs_in_Category[Current_Index];
	let Rendered_Image = Images_URL[Current_NFT_in_Rotation];

	return <img src={ Rendered_Image } className="stockroom-images" alt={ Current_NFT_in_Rotation } />
}