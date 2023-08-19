import { Selector_for_Current_Hovered_NFT } from "../redux/selector";
import { Create_Hover_Elements } from "./hover_elements";

export function Display_Graphs_for_NFT(): JSX.Element
{
    let Hovered_NFT = Selector_for_Current_Hovered_NFT();
    // let Current_Hovered_NFT = Change_NFT_for_Href(Hovered_NFT);
    // console.log(Hovered_NFT)
    let Hover_Elements = Create_Hover_Elements(Hovered_NFT);

    return Hover_Elements
}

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