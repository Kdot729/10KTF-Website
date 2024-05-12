import { NavLink } from "react-router-dom";
import { useBackground_Color } from "../../../hooks/hover_effects";
import { Capitalized_Graph_Classification_Alias } from "../../../type_aliases/categories";
import { Flex_Column_and_Row } from "../../../type_aliases/css/grid";
import { Background_Color } from "../../../type_aliases/css/css";
import { Custom_Use_Context, Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";

export function Specific_Graph_Navlinks(properties: any): JSX.Element
{
    const { graph_type, graph_navlinks } = properties;

    const Specific_NFT = Custom_Use_Context<All_Lowercase_Underscore_NFTs>(Specific_NFT_in_Category)

    return graph_navlinks.map((Navlink: Capitalized_Graph_Classification_Alias, index: number) =>
    {
        const [Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color(undefined, "#2BE6FF");
        
        const Lowercase_Graph_Specificity = Navlink.toLowerCase();
        const href = `graph/${graph_type.toLowerCase()}/${Lowercase_Graph_Specificity}/${Specific_NFT}`;

        //Note Increment index because column start at 1, not 0
        const Flex_and_Vectors = Specify_Column_in_Grid(++index);

        const All_Specific_Graph_Navlinks_Styles: Flex_Column_and_Row & Background_Color = {...Flex_and_Vectors, ...Background_Color};

        return  (       
                    <NavLink className="center-text border-around-text" style={ All_Specific_Graph_Navlinks_Styles } 
                        onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }
                        key={ Lowercase_Graph_Specificity } to={ href } target="_blank">{ Navlink }</NavLink>
                );
    });
};

function Specify_Column_in_Grid(Column_Number: number): Flex_Column_and_Row
{
    return  {
                display: "flex",
                gridColumn: `${Column_Number} / span 1`,
                gridRow: `1 / span 1`,
            };
};