import { useEffect, useState } from "react";
import { Custom_Use_Context, List_of_NFTs } from "../../../hooks/context/nft";
import {  All_Capitalized_Underscore_NFTs, All_Lowercase_Underscore_NFTs, Underscore_NFTs_Per_Category } from "../../../type_aliases/nft";
import { NFT_Images_URL } from "./images_generator";

export function Rotating_Image()
{
	const NFTs_in_Category = Custom_Use_Context<Underscore_NFTs_Per_Category>(List_of_NFTs);

    const Lowercased_NFTs_in_Category = NFTs_in_Category.map((NFT: All_Capitalized_Underscore_NFTs): All_Lowercase_Underscore_NFTs => NFT.toLowerCase() as All_Lowercase_Underscore_NFTs)

	const [ Current_Index, Set_Current_Index ] = useState(0);

	useEffect(() => 
	{
		const Timer_Until_Image_Changes = setInterval(() => 
		{
			const Length_of_Array = Lowercased_NFTs_in_Category.length - 1;

			const Conditional_Statement = (Previous_Index: number): number => (Previous_Index == Length_of_Array ? 0 : Previous_Index + 1);

			Set_Current_Index(Conditional_Statement);
		}, 10000);
		
		return () => 
		{
			//Note Cleans up the timer
			clearInterval(Timer_Until_Image_Changes);
		};

	}, []);


	const Current_NFT_in_Rotation = Lowercased_NFTs_in_Category[Current_Index];
	const Rendered_Image = NFT_Images_URL[Current_NFT_in_Rotation];

	return <img src={ Rendered_Image } className="stockroom-images" alt={ Current_NFT_in_Rotation } />
}