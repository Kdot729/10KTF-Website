import { Custom_Use_Context, Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { Specific_Graph } from "./specific_graph";
import { Graph_Categories, Graph_Categories_Alias } from "../../../hooks/context/graph_context";
import { Auto_Rows_Visible_Grid } from "../../../type_aliases/css/grid";
import { All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";

export function Graphs_of_NFT(): JSX.Element
{
    const Specific_NFT = Custom_Use_Context<All_Lowercase_Underscore_NFTs>(Specific_NFT_in_Category)

    const Amount_of_Columns = Object.keys(Custom_Use_Context<Graph_Categories_Alias>(Graph_Categories)).length;

    const Graph_Div_Style: Auto_Rows_Visible_Grid = {
                                                        display: "grid",
                                                        gridColumn: `1 / span ${Amount_of_Columns}`,
                                                        gridRow: `2`,
                                                        gridTemplateColumns: "150px",
                                                        gridAutoRows: `50px`,
                                                        overflow: "visible"
                                                    };

    const ID_of_Specific_NFT_Graphs = `${Specific_NFT}-graphs`;

    return  (
        	//Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <div id={ ID_of_Specific_NFT_Graphs } style={ Graph_Div_Style }>
                <Specific_Graph />
            </div>
            );
};