import { Testing_Images_Generator } from "../nft_images/images_generator"
import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";

export function Image_of_NFT(): JSX.Element
{
    let Isolated_NFT = Get_Specific_NFT_in_Category();
    
    let Images_URL = Testing_Images_Generator("jpeg");

    //Note Need the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    //Note Remember when indexing "Images_URL" there's a "_". Not a "-"
    let Alternatve_Value_of_NFT = Isolated_NFT.replaceAll('_', '-');

    return <img src={ Images_URL[Isolated_NFT] } className="stockroom-images" alt={ Alternatve_Value_of_NFT }></img>;

}