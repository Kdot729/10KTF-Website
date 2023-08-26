import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/custom_hook";
import { Specific_Graph } from "./specific_graph";

export function Display_Graphs_of_NFT(): JSX.Element
{
    let Isolated_NFT = Get_Specific_NFT_in_Category();

    let Graph_Div_Style =   {
                                //TODO The 3 is harded. Need to make it dynamic
                                display: "grid",
                                gridColumn: "1 / span 3",
                                gridRow: `2`,
                                gridTemplateColumns: "150px",
                                gridAutoRows: `50px`,

                                //Note Not sure why zIndex is needed when it's 0 but it fixes the problem of not being able to hover over navlinks
                                zIndex: 0
                            };

    let ID_of_Isolated_NFT_Graphs = `${Isolated_NFT}-graphs`;

    return  (
        	//Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <div id={ ID_of_Isolated_NFT_Graphs } style={ Graph_Div_Style }>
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