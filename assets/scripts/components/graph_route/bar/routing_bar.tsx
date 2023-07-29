import { Monthly_Volume_Bar_Component } from "./monthly_volume_bar"
import { Transactions_Bar_Component } from "./transactions_bar"
import { Returning_Graph_Type_From_useParams } from "../../graph_UI/axis/helper"

export function Routing_Bar()
{


    let Type = Returning_Graph_Type_From_useParams();

    switch (Type)
    {
        case "volume":
            return <Monthly_Volume_Bar_Component />
        case "transactions":
            return <Transactions_Bar_Component />
        default:
            return <></>
    }


}