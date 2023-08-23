import Images_Generator from "../images_generator"
import { useRef } from "react";
import { Get_Isolated_NFT_in_Category } from "../../data/custom_hook";

export function Image_of_NFT(): JSX.Element
{
    let Isolated_NFT = Get_Isolated_NFT_in_Category();
    
    let Images_URL = Images_Generator();

    //Delete? What is the reference being using for?
    let Image_and_Text_for_NFT_Reference = useRef({}) as any;

    //Note Need the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    //Note Remember when indexing "Images_URL" there's a "_". Not a "-"
    let Alternatve_Value_of_NFT = Isolated_NFT.replaceAll('_', '-');

    return <img src={ Images_URL[Isolated_NFT] } className="stockroom-images" alt={ Alternatve_Value_of_NFT }></img>;

}