import { useGrid } from "../../hooks/hover_effects";
import { Rotating_Image } from "./nft_images/rotating_image";
import { NFT_Container } from "./nft/nft_container";
import { Alter_NFT_Literals, Lowercase_NFT_Categories, NFT_Category_ID_Attribute, NFT_Groupings, Underscore_NFTs_Per_Category } from "../../type_aliases/nft";
import { Array_Context } from "../../hooks/context/context";
import { Context_Provider } from "../context";

export function NFT_Categories(): JSX.Element[]
{
    const Categories = Alter_NFT_Literals("_")

    const Annotating_Categories_Type = Object.entries(Categories) as NFT_Groupings[];

    return Annotating_Categories_Type.map(
        ([Category_Name, NFTs_in_Category]): JSX.Element => 
        { 
            const [{Display_Grid, Hide_Grid}, Boolean_of_Display] = useGrid(false);

            const Dash_Category_Name = Category_Name.toLowerCase() as Lowercase_NFT_Categories
            const Category_ID: NFT_Category_ID_Attribute = `${Dash_Category_Name}-category`;

            const Condition_of_Specific_NFT = Boolean_of_Display ? <NFT_Container /> : null;

            //CSS Search up div[id$="category"] to see CSS affecting the div
            return  (
                    <div id={ Category_ID } key={ Category_Name }
                        onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }>
                        <Context_Provider<JSX.Element[], Underscore_NFTs_Per_Category> Context={NFTs_in_Category} Create_Context={Array_Context}>
                            <Rotating_Image />
                            { Condition_of_Specific_NFT }           
                        </Context_Provider>
                    </div>
                    );
        });
};
