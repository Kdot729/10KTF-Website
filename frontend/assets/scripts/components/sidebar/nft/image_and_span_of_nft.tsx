import { Image_of_NFT } from "./image_of_nft";
import { Span_of_NFT } from "./span_of_nft";
import { Double_Column_and_Single_Row_Grid } from "../../../type_aliases/css/grid";
import { Undefined_Context, Use_Context } from "../../../hooks/context/context";
import { Undefined_Context_Alias } from "../../../type_aliases/context";
import { All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";

export function Image_and_Span_of_NFT(): JSX.Element
{
    const Specific_NFT = Use_Context<Undefined_Context_Alias, All_Lowercase_Underscore_NFTs>(Undefined_Context)

    const Grid_of_Image_and_Span_of_NFT: Double_Column_and_Single_Row_Grid = {
                                                                            display: "grid",
                                                                            gridColumn: `1 / span 1`,
                                                                            gridRow: "1 / span 1",

                                                                            //Note Make sure columns add up to 150px. Image is 50px. Text is 100px
                                                                            gridTemplateColumns: `50px 100px`,
                                                                            gridTemplateRows: "50px"
                                                                        };

    const ID_of_Div = `${Specific_NFT}-image-and-span`;

    return  (
                <div id={ ID_of_Div } style={ Grid_of_Image_and_Span_of_NFT }>
                    <Image_of_NFT />
                    <Span_of_NFT />      
                </div>
            );
};