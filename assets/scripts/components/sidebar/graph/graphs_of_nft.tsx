import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";
import { Specific_Graph } from "./specific_graph";
import { Get_Graph_Categories } from "../../../custom_hooks/graph_context";
import { Visible_Template_Column_and_Auto_Row_Grid } from "../../../type_annotations/sidebar/component_grid";

export function Graphs_of_NFT(): JSX.Element
{
    let Specific_NFT = Get_Specific_NFT_in_Category();

    let Amount_of_Columns = Object.keys(Get_Graph_Categories()).length;

    let Graph_Div_Style: Visible_Template_Column_and_Auto_Row_Grid =    {
                                                                            display: "grid",
                                                                            gridColumn: `1 / span ${Amount_of_Columns}`,
                                                                            gridRow: `2`,
                                                                            gridTemplateColumns: "150px",
                                                                            gridAutoRows: `50px`,
                                                                            overflow: "visible"
                                                                        };

    let ID_of_Specific_NFT_Graphs = `${Specific_NFT}-graphs`;

    return  (
        	//Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <div id={ ID_of_Specific_NFT_Graphs } style={ Graph_Div_Style }>
                <Specific_Graph />
            </div>
            );
};