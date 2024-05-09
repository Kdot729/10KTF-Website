import { useGrid } from "../../hooks/hover_effects";
import { Rotating_Image } from "./nft_images/rotating_image";
import { List_of_NFTs } from "../../hooks/context/nft";
import { Specific_NFT } from "./nft/specific_nft";
import { Alter_NFT_Literals, NFT_Categories, Lowercase_NFT_Categories, HTML_Category_ID, Underscore_NFTs_Per_Category, All_Capitalized_Underscore_NFTs } from "../../type_aliases/nft";

export function NFT_Categories(): JSX.Element[]
{
    const Categories = Alter_NFT_Literals("_")

    const Annotating_Categories_Type = Object.entries(Categories) as [NFT_Categories, Underscore_NFTs_Per_Category][];

    return Annotating_Categories_Type.map(
        ([Category_Name, NFTs_in_Category]): JSX.Element => 
        { 
            const [{Display_Grid, Hide_Grid}, Boolean_of_Display] = useGrid(false);

            const Dash_Category_Name = Category_Name.toLowerCase() as Lowercase_NFT_Categories
            const Category_ID: HTML_Category_ID = `${Dash_Category_Name}-category`;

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
    const {NFTs_in_Category}: {NFTs_in_Category: Underscore_NFTs_Per_Category extends All_Capitalized_Underscore_NFTs[] ? Underscore_NFTs_Per_Category : any[]} = properties;
    return  (
            <List_of_NFTs.Provider value={ NFTs_in_Category }>
                {properties.children}
            </List_of_NFTs.Provider>
            );
};

