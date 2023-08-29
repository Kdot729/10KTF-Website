import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";

export function X_Title(): JSX.Element
{
    let Type = Returning_Graph_Type_From_useParams();
    let X_Title;

    switch (Type)
    {
        case "basic":
        case "heatmap":
            X_Title = "Month-Year"
            break;
        case "volume":
            X_Title = "Month and Year"
            break;
        case "transactions":
            X_Title = "Address"
            break;
        default:
            X_Title = ""
            break;
    }
        
    return(
        <text className={"x-axis-title"} x={innerWidth / 2} y={innerHeight - 55}>{ X_Title }</text>
    )
}