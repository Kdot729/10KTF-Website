import { Custom_Use_Context, List_of_NFTs, Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { Image_and_Span_of_NFT } from "./image_and_span_of_nft";
import { Graphs_of_NFT } from "../graph/graphs_of_nft";
import { Use_Grid_and_Background_Color } from "../../../hooks/hover_effects";
import { Z_Index_Single_Column_and_Row_Visible_Grid } from "../../../type_aliases/css/grid";
import { Background_Color } from "../../../type_aliases/css/css";
import { All_Lowercase_Underscore_NFTs, All_Capitalized_Underscore_NFTs, Underscore_NFTs_Per_Category } from "../../../type_aliases/nft";

export function Specific_NFT(): JSX.Element[]
{
    const NFTs_in_Category = Custom_Use_Context<Underscore_NFTs_Per_Category>(List_of_NFTs);
    
    return NFTs_in_Category.map(
        (Specific_NFT: All_Capitalized_Underscore_NFTs, index: number) =>
        {
            const Lowercase_Specific_NFT = Specific_NFT.toLowerCase() as All_Lowercase_Underscore_NFTs
            const { values: { Boolean_of_Display, Background_Color }, 
                    actions: { Display_Grid_and_Change_Background_Color, Hide_Grid_and_Reset_Background_Color } } = Use_Grid_and_Background_Color();

            //Note Grid columns start 1 so we incremenet by 1. 
            //Note Increment by 1 again to start at the second column because the rotating image is taking the first column
            //Important In total we increment by 2
            const Grid_of_Specific_NFT = Create_Grid_for_Specific_NFT(index + 2);

            const ID_of_NFT_Div = `${Lowercase_Specific_NFT}-nft`;

            const All_Specific_NFT_Styles: Z_Index_Single_Column_and_Row_Visible_Grid & Background_Color  = {...Grid_of_Specific_NFT, ...Background_Color};

            return  (
                	    //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
                        <div id={ ID_of_NFT_Div } key={Lowercase_Specific_NFT} style={ All_Specific_NFT_Styles }
                            onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                            onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                            <Specific_NFT_in_Category_Provider Specific_NFT={Lowercase_Specific_NFT}>
                                <Image_and_Span_of_NFT />
                                { Boolean_of_Display ? <Graphs_of_NFT /> : null }
                            </Specific_NFT_in_Category_Provider>
                        </div>
                    );
        });
};

function Create_Grid_for_Specific_NFT(index: number): Z_Index_Single_Column_and_Row_Visible_Grid
{
    return  {
                display: "grid",
                gridColumn: `${index} / span 1`,
                gridRow: "1 / span 1",
                gridTemplateColumns: `150px`,
                gridTemplateRows: "50px",

                //Note Need z-index of 1 because it needs to go over the graph's background color
                zIndex: "1",
                overflow: "visible"
            };

};

let Specific_NFT_in_Category_Provider = (properties: any): JSX.Element => 
{
    let { Specific_NFT } = properties;

    return  (
            <Specific_NFT_in_Category.Provider value={ Specific_NFT }>
                {properties.children}
            </Specific_NFT_in_Category.Provider>
            );
};
