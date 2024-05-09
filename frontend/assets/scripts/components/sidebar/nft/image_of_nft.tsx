import { NFT_Images_URL } from "../nft_images/images_generator"
import { Get_Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { All_Lowercase_Dash_NFTs } from "../../../type_aliases/nft";

export function Image_of_NFT(): JSX.Element
{
    const Isolated_NFT = Get_Specific_NFT_in_Category()

    //Note Need the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    const Alternatve_Value_of_NFT = Isolated_NFT.replaceAll('_', '-') as All_Lowercase_Dash_NFTs

    return <img src={NFT_Images_URL[Isolated_NFT]} className="stockroom-images" alt={Alternatve_Value_of_NFT}></img>;
}