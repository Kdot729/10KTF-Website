import { Image_of_NFT } from "./image_of_nft";
import { Span_of_NFT } from "./span_of_nft";
import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";
import { Double_Pixel_Column_and_Single_Pixel_Row_Grid } from "../../../type_annotations/sidebar/component_grid";

export function Image_and_Span_of_NFT(): JSX.Element
{
    let Specific_NFT = Get_Specific_NFT_in_Category();

    let Grid_of_Image_and_Span_of_NFT: Double_Pixel_Column_and_Single_Pixel_Row_Grid =  {
                                                                                            display: "grid",
                                                                                            gridColumn: `1 / span 1`,
                                                                                            gridRow: "1 / span 1",

                                                                                            //Note Make sure columns add up to 150px. Image is 50px. Text is 100px
                                                                                            gridTemplateColumns: `50px 100px`,
                                                                                            gridTemplateRows: "50px"
                                                                                        };

    let ID_of_Div = `${Specific_NFT}-image-and-span`;

    return  (
                <div id={ ID_of_Div } style={ Grid_of_Image_and_Span_of_NFT }>
                    <Image_of_NFT />
                    <Span_of_NFT />      
                </div>
            );
};