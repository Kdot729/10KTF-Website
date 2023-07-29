// import { Create_Titles_for_Graph } from "../sidebar/container/titles";
// import { Create_X_Axis_Transactions_Bar } from "../graph_UI/axis/bar/transactions/x_axis";
// import { Create_Y_Axis_Bar } from "../graph_UI/axis/bar/transactions/y_axis";
// import { Create_Bar_Coordinates } from "../graph_UI/transactions_coordinates";
import { useParams } from "react-router-dom"
export function Transactions_Bar_Component() 
{

    let { Type, NFT } = useParams();
    let X_Title;

    switch (Type)
    {
        case "basic":
            X_Title = "Date"
            break;
        case "volume":
            X_Title = "Month and Year"
            break;
        case "transactions":
            X_Title = "Address"
            break;
        case "heatmap":
            X_Title = ""
            break;
        default:
            X_Title = ""
            break;
    }

  return (<>
            <Create_Titles_for_Graph />
            <Create_X_Axis_Transactions_Bar />
            <Create_Y_Axis_Bar />
            <Create_Bar_Coordinates />
          </>)

}