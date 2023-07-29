import { Monthly_Volume_Bar_Component } from "./monthly_volume_bar"
import { Transactions_Bar_Component } from "./transactions_bar"
import {  Route } from "react-router-dom"
import { useParams } from "react-router-dom"

export function Routing_Bar()
{

    let { Type, NFT } = useParams();

    switch (Type)
    {
        case "volume":
            return <Route path="bar/:Type/:NFT" element={ <Monthly_Volume_Bar_Component /> }/>
            break;
        case "transactions":
            return <Route path="bar/:Type/:NFT" element={ <Transactions_Bar_Component /> }/> 
        default:
            break;
    }

//   return (<>
//             <Route path="bar/:Type/:NFT" element={ <Transactions_Bar_Component /> }/> 
//             <Route path="bar/:Type/:NFT" element={ <Monthly_Volume_Bar_Component /> }/>
//           </>)

}