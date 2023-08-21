import { Hex_Color } from "../../type_casting/type";
import { NavLink } from "react-router-dom";
import { Selector_for_Current_Hovered_NFT } from "../redux/selector";
import { useGrid } from "../data/custom_hook";
export function Text_for_Graph_Specific(properties: any): any
{
    let { graph_type, row_number, graph_list } = properties;

    let [isToggle, {
        setToggle,
        Display_Grid,
        Hide_Grid
      }] = useGrid(false);
      
    console.log(graph_type)
    let Current_Hovered_NFT = Selector_for_Current_Hovered_NFT();
    let Amount_of_Columns_for_Graph_Specific = graph_list.length;
    let Container_for_Graph_Specific = {
        display: "grid",
        gridColumn: `2 / span ${Amount_of_Columns_for_Graph_Specific}`,
        gridRow: `1 / span 1`,
        gridTemplateColumns: `repeat(${Amount_of_Columns_for_Graph_Specific}, 150px)`,
        gridTemplateRows: `repeat(1, 50px)`,
    }


    return graph_list.map((Graph_List: string, index: number) =>
    {
        let Lowercase_Graph_Specificity = Graph_List.toLowerCase();
        let href = `graph/${graph_type.toLowerCase()}/${Lowercase_Graph_Specificity}/${Current_Hovered_NFT}`;
        // let href = `graph/${Lowercase_Graph_Specificity}/`;

        let Graph_Specific_Text = 
        {
            display: "flex",
            gridColumn: `${++index} / span 1`,
            gridRow: `1 / span 1`,
            backgroundColor: "#c9c7c5"
        }

        return  (        <div className="graph-lnks" style={ Container_for_Graph_Specific }>
                    <NavLink className="center-nav-link" style={ Graph_Specific_Text } 
                        key={ Lowercase_Graph_Specificity } to={ href } target="_blank">{ Graph_List }</NavLink>
                        </div>
                )
    }

    )
    // return  (
    //     <div className="graph-lnks" style={ Container_for_Graph_Specific }>
    //         { Graph_Specific }
    //     </div>
    //     )

}

let Change_Background_Color = ({isActive}: {isActive: boolean}): Record<string, Hex_Color> =>
{
    return  {
                backgroundColor: isActive ? "#6C706E" : "#c9c7c5",
                color: isActive ? "#000000 " : "#068A86"
            };
};