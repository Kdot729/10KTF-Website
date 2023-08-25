import { Image_of_NFT } from "./image_of_nft";
import { Span_of_NFT } from "./span_of_nft";

export function Image_and_Span_of_NFT(): JSX.Element
{

    let Grid_of_NFT_Container = {
        display: "grid",
        gridColumn: `1 / span 1`,
        gridRow: "1",

        //Note Make sure columns add up to 150px. Image is 50px. Text is 100px
        gridTemplateColumns: `50px 100px`,
        gridAutoRows: "50px"
    }
    return  (
                <div id="container-for-image-and-span" style={ Grid_of_NFT_Container }>
                    <Image_of_NFT />
                    <Span_of_NFT />      
                </div>
            )
}