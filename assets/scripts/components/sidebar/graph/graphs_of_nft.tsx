import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";
import { Specific_Graph } from "./specific_graph";
import { Get_Graph_Categories } from "../../../custom_hooks/graph_context";
import { CSS_of_Graphs_of_NFT } from "../../../type_annotations/sidebar/component_grid";

export function Graphs_of_NFT(): JSX.Element
{
    let Specific_NFT = Get_Specific_NFT_in_Category();

    let Amount_of_Columns = Object.keys(Get_Graph_Categories()).length;

    let Graph_Div_Style: CSS_of_Graphs_of_NFT =    {
                                                        display: "grid",
                                                        gridColumn: `1 / span ${Amount_of_Columns}`,
                                                        gridRow: `2`,
                                                        gridTemplateColumns: "150px",
                                                        gridAutoRows: `50px`,

                                                        //Note Not sure why zIndex is needed when it's 0 but it fixes the problem of not being able to hover over navlinks
                                                        //Delete? Can probably deleted zIndex
                                                        // zIndex: 0,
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

//Delete? What's the point of this function
// function Change_NFT_for_Href(Hovered_NFT: any): string
// {
//     if (typeof Hovered_NFT !== "string")
//     {    
//         let Stringify_Redux_State = JSON.stringify(Hovered_NFT)
//         let JSONify_Redux_State = JSON.parse(Stringify_Redux_State)
        
//         return JSONify_Redux_State["payload"]
//     }
//     else
//     {
//         return Hovered_NFT
//     }
// }