import { Specific_NFT_Context } from "../../../hooks/context/context";
import { useGrid } from "../../../hooks/hover_effects";
import { Decosntruct_Navlinks } from "../../../type_aliases/categories";
import { Repeat_Vectors_Visible_Grid } from "../../../type_aliases/css/grid";

export function Navlink_Container({children, Graph_Classification}: Decosntruct_Navlinks): JSX.Element
{
    const [{Display_Grid}] = useGrid(false);

    const Number_of_Columns = Graph_Classification.length;

    const CSS_Styles: Repeat_Vectors_Visible_Grid = {
                                                                    display: "grid",
                                                                    gridColumn: `2 / span ${Number_of_Columns}`,
                                                                    gridRow: `1 / span 1`,
                                                                    gridTemplateColumns: `repeat(${Number_of_Columns}, 150px)`,
                                                                    gridTemplateRows: `repeat(1, 50px)`,
                                                                    overflow: "visible"
                                                                };

    const ID_Attribute = `${Specific_NFT_Context()}-div`;

    return  (
            //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <div id={ID_Attribute} style={ CSS_Styles } onMouseEnter={ Display_Grid } >
                {children}
            </div>
            );
};
