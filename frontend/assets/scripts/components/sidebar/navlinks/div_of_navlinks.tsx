import { Custom_Use_Context, Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { useGrid } from "../../../hooks/hover_effects";
import { Repeat_Vectors_Visible_Grid } from "../../../type_aliases/css/grid";
import { All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";

export function Div_of_Navlinks(properties: any): JSX.Element
{
    let { graph_navlinks } = properties;

    let [{Display_Grid}] = useGrid(false);

    let Specific_NFT = Custom_Use_Context<All_Lowercase_Underscore_NFTs>(Specific_NFT_in_Category)

    let Amount_of_Columns_for_Graph_Specific = graph_navlinks.length;

    let Style_of_Div_of_Navlinks: Repeat_Vectors_Visible_Grid = {
                                                                    display: "grid",
                                                                    gridColumn: `2 / span ${Amount_of_Columns_for_Graph_Specific}`,
                                                                    gridRow: `1 / span 1`,
                                                                    gridTemplateColumns: `repeat(${Amount_of_Columns_for_Graph_Specific}, 150px)`,
                                                                    gridTemplateRows: `repeat(1, 50px)`,
                                                                    overflow: "visible"
                                                                };

    let ID_of_Div_Holding_Navlinks = `${Specific_NFT}`;

    return  (
            //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <div id={ ID_of_Div_Holding_Navlinks } style={ Style_of_Div_of_Navlinks } onMouseEnter={ Display_Grid } >
                { properties.children }
            </div>
            );
};
