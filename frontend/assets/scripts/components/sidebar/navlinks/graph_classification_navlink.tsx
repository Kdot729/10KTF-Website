import { NavLink } from "react-router-dom";
import { useBackground_Color } from "../../../hooks/hover_effects";
import { Capitalized_Graph_Classification, Decosntruct_Graph_Groupings, Graph_URLs, Lowercased_Graph_Classification } from "../../../type_aliases/categories";
import { Flex_Column_and_Row } from "../../../type_aliases/css/grid";
import { Background_Color } from "../../../type_aliases/css/css";
import { Specific_NFT_Context } from "../../../hooks/context/context";

export function Graph_Classification_Navlink({Graph_Classification, Graph_Group}: Decosntruct_Graph_Groupings): JSX.Element[]
{
    return Graph_Classification.map((Navlink_Name: Capitalized_Graph_Classification, index: number) =>
    {
        const [Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color(undefined, "#2BE6FF");
        
        const Lowercased_Graph_Classification = Navlink_Name.toLowerCase() as Lowercased_Graph_Classification
        const href = `graph/${Graph_Group.toLowerCase()}/${Lowercased_Graph_Classification}/${Specific_NFT_Context()}` as Graph_URLs;

        //Note Increment index because column start at 1, not 0
        const Flex_Styles: Flex_Column_and_Row ={
                                                    display: "flex",
                                                    gridColumn: `${++index} / span 1`,
                                                    gridRow: `1 / span 1`,
                                                }

        const CSS_Styles: Flex_Column_and_Row & Background_Color = {...Flex_Styles, ...Background_Color};

        return  (       
                    <NavLink className="center-text border-around-text" style={CSS_Styles} 
                        onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }
                        key={ Lowercased_Graph_Classification } to={ href } target="_blank">{Navlink_Name}</NavLink>
                );
    });
};