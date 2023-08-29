import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";

export function Y_Title(): JSX.Element
{

    let Type = Returning_Graph_Type_From_useParams();
    let Y_Title;

    switch (Type)
    {
        case "basic":
        case "volume":
            Y_Title = "ETH"
            break;
        case "transactions":
            Y_Title = "Amount of Transactions"
            break;
        case "heatmap":
            Y_Title = "Weekday"
            break;
        default:
            Y_Title = ""
            break;
    }

    //Note It "translate", first. Then, "rotate" 
    let Translate_and_Rotate_Y_Axis_Title = `translate(${-(50 / 2)},${innerHeight /2}) rotate(-90)`



    return(
            <text className={"y-axis-title"} transform={Translate_and_Rotate_Y_Axis_Title}>{ Y_Title }</text>
    )
}