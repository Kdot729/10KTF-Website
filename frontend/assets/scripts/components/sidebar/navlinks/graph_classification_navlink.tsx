import { NavLink } from "react-router-dom";
import { useBackground_Color } from "../../../hooks/hover_effects";
import { Capitalized_Graph_Classification, Decosntruct_Graph_Groupings, Lowercased_Graph_Classification } from "../../../type_aliases/categories";
import { Flex_Column_and_Row } from "../../../type_aliases/css/grid";
import { Background_Color } from "../../../type_aliases/css/css";
import { Undefined_Context, Use_Context } from "../../../hooks/context/context";
import { Undefined_Context_Alias } from "../../../type_aliases/context";
import { All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";

export function Graph_Classification_Navlink({Graph_Classification, Graph_Group}: Decosntruct_Graph_Groupings): JSX.Element[]
{
    const Specific_NFT = Use_Context<Undefined_Context_Alias, All_Lowercase_Underscore_NFTs>(Undefined_Context)

    return Graph_Classification.map((Navlink: Capitalized_Graph_Classification, index: number) =>
    {
        const [Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color(undefined, "#2BE6FF");
        
        const Lowercased_Graph_Classification = Navlink.toLowerCase() as Lowercased_Graph_Classification
        const href = `graph/${Graph_Group.toLowerCase()}/${Lowercased_Graph_Classification}/${Specific_NFT}`;

        //Note Increment index because column start at 1, not 0
        const Flex_and_Vectors = Specify_Column_in_Grid(++index);

        const All_Specific_Graph_Classification_Styles: Flex_Column_and_Row & Background_Color = {...Flex_and_Vectors, ...Background_Color};

        return  (       
                    <NavLink className="center-text border-around-text" style={ All_Specific_Graph_Classification_Styles } 
                        onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }
                        key={ Lowercased_Graph_Classification } to={ href } target="_blank">{ Navlink }</NavLink>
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