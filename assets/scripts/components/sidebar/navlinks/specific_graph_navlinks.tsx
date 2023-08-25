import { Hex_Color } from "../../../type_casting/type";
import { NavLink } from "react-router-dom";
import { Selector_for_Current_Hovered_NFT } from "../../redux/selector";
import { useGrid } from "../../data/custom_hook";
import { Get_Isolated_NFT_in_Category } from "../../data/custom_hook";
import { useBackground_Color } from "../../data/custom_hook";

export function Specific_Graph_Navlinks(properties: any): any
{
    let { graph_type, graph_list } = properties;

    let [isToggle, { setToggle, Display_Grid, Hide_Grid }] = useGrid(false);

    //! Aren't Isolated_NFT and Current_Hovered_NFT doing the same thing
    let Isolated_NFT = Get_Isolated_NFT_in_Category();
      
    let Current_Hovered_NFT = Selector_for_Current_Hovered_NFT();

    return  graph_list.map((Graph_List: string, index: number) =>
    {

        let [Hover_Text_Background_Color, { Change_Color, Reset_Color, Different_Color } ] = useBackground_Color("#c9c7c5");
        
        let Lowercase_Graph_Specificity = Graph_List.toLowerCase();
        let href = `graph/${graph_type.toLowerCase()}/${Lowercase_Graph_Specificity}/${Current_Hovered_NFT}`;
        // let href = `graph/${Lowercase_Graph_Specificity}/`;

        let Navlink_Text = 
        {
            display: "flex",
            gridColumn: `${++index} / span 1`,
            gridRow: `1 / span 1`,
            backgroundColor: "#c9c7c5"
        };

        return  (       
                    <NavLink className="center-text border-around-text" style={ {...Navlink_Text, ...Hover_Text_Background_Color} } 
                        onMouseEnter={ Different_Color } onMouseLeave={ Reset_Color }
                        key={ Lowercase_Graph_Specificity } to={ href } target="_blank">{ Graph_List }</NavLink>
                );
    });
};