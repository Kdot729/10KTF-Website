import { Hex_Color } from "../../type_casting/type";
import { NavLink } from "react-router-dom";
import { Selector_for_Current_Hovered_NFT } from "../redux/selector";
import { useGrid } from "../data/custom_hook";
import { Get_Isolated_NFT_in_Category } from "../data/custom_hook";

export function Text_for_Graph_Specific(properties: any): any
{
    let { graph_type, row_number, graph_list } = properties;

    let [isToggle, { setToggle, Display_Grid, Hide_Grid }] = useGrid(false);
    
    //! Aren't Isolated_NFT and Current_Hovered_NFT doing the same thing
    let Isolated_NFT = Get_Isolated_NFT_in_Category();
      
    let Current_Hovered_NFT = Selector_for_Current_Hovered_NFT();

    let Amount_of_Columns_for_Graph_Specific = graph_list.length;

    let Container_for_Navlink =  {
                                            display: "grid",
                                            gridColumn: `2 / span ${Amount_of_Columns_for_Graph_Specific}`,
                                            gridRow: `1 / span 1`,
                                            gridTemplateColumns: `repeat(${Amount_of_Columns_for_Graph_Specific}, 150px)`,
                                            gridTemplateRows: `repeat(1, 50px)`,
                                        };

    let ID_of_Div_Holding_Navlinks = `${Isolated_NFT}`;

    let Navlinks =  graph_list.map((Graph_List: string, index: number) =>
    {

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



        //TODO There's a problem with the "volume" and "transactions". It renders a grid for each instead of one for both
        return  (       
                        <NavLink className="center-nav-link" style={ Navlink_Text } 
                                key={ Lowercase_Graph_Specificity } to={ href } target="_blank">{ Graph_List }</NavLink>
                )
    });

    return  (
            //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <div id={ ID_of_Div_Holding_Navlinks } style={ Container_for_Navlink } onMouseEnter={ Display_Grid }>
                { Navlinks}
            </div>
            )
};

let Change_Background_Color = ({isActive}: {isActive: boolean}): Record<string, Hex_Color> =>
{
    return  {
                backgroundColor: isActive ? "#6C706E" : "#c9c7c5",
                color: isActive ? "#000000 " : "#068A86"
            };
};