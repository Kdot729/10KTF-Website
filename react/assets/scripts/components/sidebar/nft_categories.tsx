import { useGrid } from "../../custom_hooks/hover_effects";
import { Rotating_Image } from "./nft_images/rotating_image";
import { List_of_NFTs } from "../../custom_hooks/nft_context";
import { Specific_NFT } from "./nft/specific_nft";
import { All_Categories_Underscore_Delimiter, Name_of_NFT_Categories } from "../../type_annotations/nft";

export function NFT_Categories(): JSX.Element[]
{
    let Categories: Record<Name_of_NFT_Categories, All_Categories_Underscore_Delimiter> =  {
                                                                                "Tools": ["thimble", "scissor", "tape"],
                                                                                "Collection 1": ["daypack", "high_tops"] as All_Categories_Underscore_Delimiter,
                                                                                "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"] as All_Categories_Underscore_Delimiter,
                                                                                "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"] as All_Categories_Underscore_Delimiter,
                                                                                "Misc": ["g_tag"] as unknown as All_Categories_Underscore_Delimiter 
                                                                            };

    let Annotating_Categories_Type = Object.entries(Categories) as [Name_of_NFT_Categories, All_Categories_Underscore_Delimiter][];

    return Annotating_Categories_Type.map(
        ([Category_Name, NFTs_in_Category]): JSX.Element => 
        { 
            let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

            let Category_ID = `${Category_Name.toLowerCase().replace(" ","-")}-category`;

            let Condition_of_Specific_NFT = Boolean_of_Display ? <Specific_NFT /> : null;

            //CSS Search up div[id$="category"] to see CSS affecting the div
            return  <div id={ Category_ID } key={ Category_Name }
                        onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }>
                        <NFT_Context_Provider NFTs_in_Category={ NFTs_in_Category }>
                            <Rotating_Image />
                            { Condition_of_Specific_NFT }           
                        </NFT_Context_Provider>
                    </div>;

        });
};

let NFT_Context_Provider = (properties: any): JSX.Element => 
{
    let { NFTs_in_Category }: {NFTs_in_Category: All_Categories_Underscore_Delimiter} = properties;

    return  (
            <List_of_NFTs.Provider value={ NFTs_in_Category }>
                {properties.children}
            </List_of_NFTs.Provider>
            );
};

