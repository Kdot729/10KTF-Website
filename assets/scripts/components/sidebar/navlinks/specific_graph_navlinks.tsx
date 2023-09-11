import { NavLink } from "react-router-dom";
import { useBackground_Color } from "../../../custom_hooks/hover_effects";
import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";
import { CSS_of_Navlinks, Pre_CSS_of_Specific_Graph_Navlinks } from "../../../type_annotations/sidebar/component_grid";
import { Capitalize_Types_of_Graph } from "../../../type_annotations/graph";

export function Specific_Graph_Navlinks(properties: any): any
{
    let { graph_type, graph_navlinks } = properties;

    let Specific_NFT = Get_Specific_NFT_in_Category();

    return graph_navlinks.map((Navlink: Capitalize_Types_of_Graph, index: number) =>
    {
        let [Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color(undefined, "#2BE6FF");
        
        let Lowercase_Graph_Specificity = Navlink.toLowerCase();
        let href = `graph/${graph_type.toLowerCase()}/${Lowercase_Graph_Specificity}/${Specific_NFT}`;

        //Note Increment index because column start at 1, not 0
        let Navlinks_Position_In_Grid = Create_Grid_for_Specific_Graph_Navlinks(++index);

        let All_Specific_Graph_Navlinks_Styles: CSS_of_Navlinks = {...Navlinks_Position_In_Grid, ...Background_Color};

        return  (       
                    <NavLink className="center-text border-around-text" style={ All_Specific_Graph_Navlinks_Styles } 
                        onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }
                        key={ Lowercase_Graph_Specificity } to={ href } target="_blank">{ Navlink }</NavLink>
                );
    });
};

function Create_Grid_for_Specific_Graph_Navlinks(Column_Number: number): Pre_CSS_of_Specific_Graph_Navlinks
{
    return  {
                display: "flex",
                gridColumn: `${Column_Number} / span 1`,
                gridRow: `1 / span 1`,
            };
};