import { NFT_Images_URL } from "../nft_images/images_generator"
import { All_Lowercase_Dash_NFTs, All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";
import { Undefined_Context, Use_Context } from "../../../hooks/context/context";
import { Undefined_Context_Alias } from "../../../type_aliases/context";

export function Image_of_NFT(): JSX.Element
{
    const Specific_NFT = Use_Context<Undefined_Context_Alias, All_Lowercase_Underscore_NFTs>(Undefined_Context)

    //Note Want "alt" attribute to have a "-" to be consistent with syntax in html
    const Alternatve_Value_of_NFT = Specific_NFT.replaceAll('_', '-') as All_Lowercase_Dash_NFTs

    return <img src={NFT_Images_URL[Specific_NFT]} className="stockroom-images" alt={Alternatve_Value_of_NFT}></img>;
}