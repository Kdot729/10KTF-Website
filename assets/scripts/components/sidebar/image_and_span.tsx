import { Image_of_NFT } from "./isolated_image_of_nft";
import { Span_of_NFT } from "./isolated_span_of_nft";
import { Display_Graphs_of_NFT } from "./display_graphs_of_nft";
import { useGrid } from "../data/custom_hook";

export function Image_and_Span()
{
    let [isToggle, { setToggle, Display_Grid, Hide_Grid} ] = useGrid(false);

    let Container_for_Image_and_Span_Style = {
        display: "grid",
        gridColumn: `1 / span 1`,
        gridRow: "1",

        //Note Make sure columns add up to 150px. Image is 50px. Text is 100px
        gridTemplateColumns: `50px 100px`,
        gridAutoRows: "50px"
    }

    let Condtion_to_Display_Graphs_of_NFT = isToggle ? <Display_Graphs_of_NFT /> : null;

    return  (
            <div id="container-for-image-and-span"style={ Container_for_Image_and_Span_Style } onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }>
                <Image_of_NFT />
                <Span_of_NFT />
                                                { Condtion_to_Display_Graphs_of_NFT }
            </div>
            )
}