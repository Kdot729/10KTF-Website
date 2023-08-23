import { Image_of_NFT } from "./isolated_image_of_nft";
import { Span_of_NFT } from "./isolated_span_of_nft";

export function Image_and_Span()
{
    let Container_for_Image_and_Span_Style = {
        display: "grid",
        gridColumn: `1 / span 1`,
        gridRow: "1",

        //Note Make sure columns add up to 150px. Image is 50px. Text is 100px
        gridTemplateColumns: `50px 100px`,
        gridAutoRows: "50px"
    }
    return  (
            <div id="container-for-image-and-span"style={ Container_for_Image_and_Span_Style }>
                <Image_of_NFT />
                <Span_of_NFT />
            </div>
            )
}