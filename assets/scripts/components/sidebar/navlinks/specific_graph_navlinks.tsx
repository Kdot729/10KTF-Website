import { Hex_Color } from "../../../type_casting/type";
import { NavLink } from "react-router-dom";
import { useGrid } from "../../../custom_hooks/custom_hook";
import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/custom_hook";
import { useBackground_Color } from "../../../custom_hooks/custom_hook";

export function Specific_Graph_Navlinks(properties: any): any
{
    let { graph_type, graph_list } = properties;

    let [isToggle, { setToggle, Display_Grid, Hide_Grid }] = useGrid(false);

    let Specific_NFT = Get_Specific_NFT_in_Category();

    return  graph_list.map((Graph_List: string, index: number) =>
    {

        let [Hover_Text_Background_Color, { Change_Color, Reset_Color } ] = useBackground_Color("#2BE6FF");
        
        let Lowercase_Graph_Specificity = Graph_List.toLowerCase();
        let href = `graph/${graph_type.toLowerCase()}/${Lowercase_Graph_Specificity}/${Specific_NFT}`;

        //Note Increment index because column start at 1, not 0
        let Grid_of_Specific_Graph_Navlinks = Create_Grid_for_Specific_Graph_Navlinks(++index);

        let All_Specific_Graph_Navlinks_Styles = {...Grid_of_Specific_Graph_Navlinks, ...Hover_Text_Background_Color};

        return  (       
                    <NavLink className="center-text border-around-text" style={ All_Specific_Graph_Navlinks_Styles } 
                        onMouseEnter={ Change_Color } onMouseLeave={ Reset_Color }
                        key={ Lowercase_Graph_Specificity } to={ href } target="_blank">{ Graph_List }</NavLink>
                );
    });
};

interface Grid_of_Specific_Graph_Navlinks
{
    [key: string]: string;
    display: string;
    gridColumn: string;
    gridRow: string;
    backgroundColor: Hex_Color;
};

function Create_Grid_for_Specific_Graph_Navlinks(Column_Number: number): Grid_of_Specific_Graph_Navlinks
{
    return  {
                display: "flex",
                gridColumn: `${Column_Number} / span 1`,
                gridRow: `1 / span 1`,
                backgroundColor: "#c9c7c5"
            };
};