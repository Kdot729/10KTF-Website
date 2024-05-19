import { Graph_Grouping } from "./graph_grouping";
import { Single_Column_and_Row_Visible_Grid } from "../../../type_aliases/css/grid";
import { Specific_NFT_Context } from "../../../hooks/context/context";

export function Graphs_of_NFT(): JSX.Element
{
    const CSS_Styles: Single_Column_and_Row_Visible_Grid = {
                                                                display: "grid",
                                                                gridColumn: `1 / span 1`,
                                                                gridRow: `2 / span -1`,
                                                                gridTemplateColumns: "150px",
                                                                gridTemplateRows: `50px`,
                                                                overflow: "visible"
                                                            }

    const ID_Attribute = `${Specific_NFT_Context()}-graphs`

    return  (
        	//Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when Specific_NFT_Context
            <div id={ID_Attribute} style={CSS_Styles}>
                <Graph_Grouping />
            </div>
            )
}