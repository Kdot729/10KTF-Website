import { useEffect, useState } from "react";
import { Get_NFTs_in_Category } from "../../../hooks/context/nft";
import {  All_Underscore_NFTs, All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";
import { NFT_Images_URL } from "./images_generator";

export function Rotating_Image()
{
	let NFTs_in_Category = Get_NFTs_in_Category();

    NFTs_in_Category = NFTs_in_Category.map((NFT: All_Underscore_NFTs): All_Lowercase_Underscore_NFTs => NFT.toLowerCase() as All_Lowercase_Underscore_NFTs)

	let [ Current_Index, Set_Current_Index ] = useState(0);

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
	let Rendered_Image = NFT_Images_URL[Current_NFT_in_Rotation];

	return <img src={ Rendered_Image } className="stockroom-images" alt={ Current_NFT_in_Rotation } />
}