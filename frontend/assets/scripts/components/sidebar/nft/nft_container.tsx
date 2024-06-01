import { Use_Grid_and_Background_Color } from "../../../hooks/hover_effects";
import { Create_Grid_Function, Z_Index_Double_Column_and_Single_Row_Visible_Grid } from "../../../type_aliases/css/grid";
import { Background_Color } from "../../../type_aliases/css/css";
import { All_Lowercase_Underscore_NFTs, All_Capitalized_Underscore_NFTs, NFT_Container_ID_Attribute } from "../../../type_aliases/nft";
import { NFTs_Per_Category, Undefined_Context } from "../../../hooks/context/context";
import { Context_Provider } from "../../context";
import { NFT_Image } from "./nft_image";
import { NFT_Name } from "./nft_name";
import { Graph_Grouping } from "../graph/graph_grouping";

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
            const { values: { Boolean_of_Display, Background_Color }, 
                    actions: { Display_Grid_and_Change_Background_Color, Hide_Grid_and_Reset_Background_Color } } = Use_Grid_and_Background_Color();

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

            const CSS_Styles: Z_Index_Double_Column_and_Single_Row_Visible_Grid & Background_Color  = {...Grid_Styles, ...Background_Color};

            return  (
                	    //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when Z_Index_Double_Column_and_Single_Row_Visible_Grid
                        <div id={ID_Attribute} key={Lowercase_Specific_NFT} style={CSS_Styles}
                            onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                            onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                            <Context_Provider<All_Lowercase_Underscore_NFTs> Context={Lowercase_Specific_NFT} Create_Context={Undefined_Context}>
                                <NFT_Image />
                                <NFT_Name />  
                                { Boolean_of_Display ? <Graph_Grouping Base_Grid={Base_Grid}/> : null }
                            </Context_Provider>
                        </div>
                    );
        });
};