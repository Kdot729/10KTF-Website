import { Specific_Graph } from "./specific_graph";
import { Single_Column_and_Row_Visible_Grid } from "../../../type_aliases/css/grid";
import { Undefined_Context, Use_Context } from "../../../hooks/context/context";
import { All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";
import { Undefined_Context_Alias } from "../../../type_aliases/context";

export function Graphs_of_NFT(): JSX.Element
{
    const Specific_NFT = Use_Context<Undefined_Context_Alias, All_Lowercase_Underscore_NFTs>(Undefined_Context)
    const Graph_Div_Style: Single_Column_and_Row_Visible_Grid = {
                                                        display: "grid",
                                                        gridColumn: `1 / span 1`,
                                                        gridRow: `2 / span -1`,
                                                        gridTemplateColumns: "150px",
                                                        gridTemplateRows: `50px`,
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