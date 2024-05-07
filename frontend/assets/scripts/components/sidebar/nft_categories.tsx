import { useGrid } from "../../hooks/hover_effects";
import { Rotating_Image } from "./nft_images/rotating_image";
import { List_of_NFTs } from "../../hooks/context/nft";
import { Specific_NFT } from "./nft/specific_nft";
import { Lowercase_NFTs_in_Category, Space_NFT_Categories, Append_Literals, Dash_Lowercase_NFT_Categories } from "../../type_aliases/nft";
import { NFT_Categories } from "../../type_aliases/nft";

export function NFT_Categories(): JSX.Element[]
{
    const Categories: NFT_Categories =    {
                                            "Tools": ["thimble", "scissor", "tape"],
                                            "Collection 1": ["daypack", "high_tops"],
                                            "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"],
                                            "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"],
                                            "Misc": ["g_tag"]
                                        };

    const Annotating_Categories_Type = Object.entries(Categories) as [Space_NFT_Categories, Lowercase_NFTs_in_Category][];

    return Annotating_Categories_Type.map(
        ([Category_Name, NFTs_in_Category]): JSX.Element => 
        { 
            const [{Display_Grid, Hide_Grid}, Boolean_of_Display] = useGrid(false);

            const Dash_Category_Name = Category_Name.toLowerCase().replace(" ","-") as Dash_Lowercase_NFT_Categories
            const Category_ID: Append_Literals<Dash_Lowercase_NFT_Categories, "category"> = `${Dash_Category_Name}-category`;

            const Condition_of_Specific_NFT = Boolean_of_Display ? <Specific_NFT /> : null;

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
    const { NFTs_in_Category }: {NFTs_in_Category: Lowercase_NFTs_in_Category} = properties;

    return  (
            <List_of_NFTs.Provider value={ NFTs_in_Category }>
                {properties.children}
            </List_of_NFTs.Provider>
            );
};

