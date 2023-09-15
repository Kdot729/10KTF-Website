import { Get_NFTs_in_Category, Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";
import { Image_and_Span_of_NFT } from "./image_and_span_of_nft";
import { useBackground_Color, useGrid } from "../../../custom_hooks/hover_effects";
import { Graphs_of_NFT } from "../graph/graphs_of_nft";
import { Overflow_and_Z_Index_Grid, Overflow_Z_Index_and_Background_Color_Grid  } from "../../../type_annotations/sidebar/component_grid";
import { Single_NFT_in_Category_Underscore_Delimiter } from "../../../type_annotations/nft";

export function Specific_NFT(): JSX.Element[]
{
    let NFTs_in_Category = Get_NFTs_in_Category();
    
    return NFTs_in_Category.map(
        (Specific_NFT: Single_NFT_in_Category_Underscore_Delimiter, index: number) =>
        {
        
            let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

            //Note Grid columns start 1 so we incremenet by 1. 
            //Note Increment by 1 again to start at the second column because the rotating image is taking the first column
            //Important In total we increment by 2
            let Grid_of_Specific_NFT = Create_Grid_for_Specific_NFT(index + 2);

            let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color(undefined, "#1E3EB1");
            
            let ID_of_NFT_Div = `${Specific_NFT}-nft`;
            
            let Display_Grid_and_Change_Background_Color = (): void =>
            {
                Display_Grid();
                Change_Background_Color();
            };

            let Hide_Grid_and_Reset_Background_Color = (): void =>
            {
                Hide_Grid();
                Reset_Background_Color();
            };

            let All_Specific_NFT_Styles: Overflow_Z_Index_and_Background_Color_Grid  = {...Grid_of_Specific_NFT, ...Background_Color};

            return  (
                	    //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
                        <div id={ ID_of_NFT_Div } key={ Specific_NFT } style={ All_Specific_NFT_Styles }
                            onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                            onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                            <Specific_NFT_in_Category_Provider Specific_NFT={ Specific_NFT }>
                                <Image_and_Span_of_NFT />
                                {Boolean_of_Display ? <Graphs_of_NFT /> : null}
                            </Specific_NFT_in_Category_Provider>
                        </div>
                    );
        });
};

function Create_Grid_for_Specific_NFT(index: number): Overflow_and_Z_Index_Grid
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
