import { NFT_Images_URL } from "../nft_images/images_generator"
import { Custom_Use_Context, Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { All_Lowercase_Dash_NFTs, All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";

export function Image_of_NFT(): JSX.Element
{
    const Isolated_NFT = Custom_Use_Context<All_Lowercase_Underscore_NFTs>(Specific_NFT_in_Category)

    //Note Want "alt" attribute to have a "-" to be consistent with syntax in html
    const Alternatve_Value_of_NFT = Isolated_NFT.replaceAll('_', '-') as All_Lowercase_Dash_NFTs

    return <img src={NFT_Images_URL[Isolated_NFT]} className="stockroom-images" alt={Alternatve_Value_of_NFT}></img>;
}