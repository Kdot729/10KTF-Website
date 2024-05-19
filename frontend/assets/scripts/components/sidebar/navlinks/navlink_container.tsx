import { Specific_NFT_Context } from "../../../hooks/context/context";
import { useGrid } from "../../../hooks/hover_effects";
import { Decosntruct_Navlinks } from "../../../type_aliases/categories";
import { Repeat_Vectors_Visible_Grid } from "../../../type_aliases/css/grid";

export function Navlink_Container({children, Graph_Classification}: Decosntruct_Navlinks): JSX.Element
{
    const [{Display_Grid}] = useGrid(false);

    const Amount_of_Columns_for_Graph_Specific = Graph_Classification.length;

    const Style_of_Div_of_Navlinks: Repeat_Vectors_Visible_Grid = {
                                                                    display: "grid",
                                                                    gridColumn: `2 / span ${Amount_of_Columns_for_Graph_Specific}`,
                                                                    gridRow: `1 / span 1`,
                                                                    gridTemplateColumns: `repeat(${Amount_of_Columns_for_Graph_Specific}, 150px)`,
                                                                    gridTemplateRows: `repeat(1, 50px)`,
                                                                    overflow: "visible"
                                                                };

    const ID_of_Div_Holding_Navlinks = `${Specific_NFT_Context()}-div`;

    return  (
            //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <div id={ ID_of_Div_Holding_Navlinks } style={ Style_of_Div_of_Navlinks } onMouseEnter={ Display_Grid } >
                {children}
            </div>
            );
};
