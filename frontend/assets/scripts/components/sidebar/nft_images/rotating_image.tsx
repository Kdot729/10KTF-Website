import { Generate_Images } from "./images_generator"
import { useEffect, useState } from "react";
import { Get_NFTs_in_Category } from "../../../hooks/context/nft";
import { All_NFTs, Lowercase_All_NFTs } from "../../../type_aliases/nft";

export function Rotating_Image()
{
	let NFTs_in_Category = Get_NFTs_in_Category();

    NFTs_in_Category.map((NFT: All_NFTs): Lowercase_All_NFTs => NFT.toLowerCase() as Lowercase_All_NFTs)

	let [ Current_Index, Set_Current_Index ] = useState(0);

	let Images_URL = Generate_Images("jpeg");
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