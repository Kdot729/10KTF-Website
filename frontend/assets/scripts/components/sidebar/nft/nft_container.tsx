import { Create_Grid_Function, Z_Index_Double_Column_and_Single_Row_Visible_Grid } from "../../../type_aliases/css/grid";
import { All_Lowercase_Underscore_NFTs, All_Capitalized_Underscore_NFTs, NFT_Container_ID_Attribute } from "../../../type_aliases/nft";
import { NFTs_Per_Category, Undefined_Context } from "../../../hooks/context/context";
import { Context_Provider } from "../../context";
import { NFT_Image } from "./nft_image";
import { NFT_Name } from "./nft_name";
import { Graph_Grouping } from "../graph/graph_grouping";
import { Background_Grid } from "./background_grid";

export const NFT_Container = (): JSX.Element[] =>
{
    const Base_Grid: Create_Grid_Function = {
                                                display: "grid",
                                                gridColumn: "1 / span 1",
                                                gridTemplateRows: "50px",
                                                overflow: "visible"
                                            }
    return NFTs_Per_Category().map(
        (Specific_NFT: All_Capitalized_Underscore_NFTs, index: number) =>
        {
            const Lowercase_Specific_NFT = Specific_NFT.toLowerCase() as All_Lowercase_Underscore_NFTs

            //Note Grid columns start 1 so we incremenet by 1. 
            //Note Increment by 1 again to start at the second column because the rotating image is taking the first column
            //Important In total we increment by 2
            const Grid_Styles: Z_Index_Double_Column_and_Single_Row_Visible_Grid = {...Base_Grid,
                                    gridColumn: `${index + 2} / span 1`, 
                                    gridTemplateColumns: `50px 100px`, 
                                    zIndex: "1",
                                    gridRow: `1 / span 1`
                                }
            
            const ID_Attribute: NFT_Container_ID_Attribute = `${Lowercase_Specific_NFT}-nft`;

            return  (
                        <Context_Provider<JSX.Element, All_Lowercase_Underscore_NFTs> Context={Lowercase_Specific_NFT} Create_Context={Undefined_Context} key={ID_Attribute}>
                            <Background_Grid<JSX.Element[], Z_Index_Double_Column_and_Single_Row_Visible_Grid> Class_Name={""} ID={ID_Attribute}
                                Grid_Styles={Grid_Styles} Conditional_Component={<Graph_Grouping Base_Grid={Base_Grid}/>}>
                                    <NFT_Image />
                                    <NFT_Name />         
                            </Background_Grid>
                        </Context_Provider>
                    );
        });
};