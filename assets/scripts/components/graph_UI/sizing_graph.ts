import { Returning_Graph_Type_From_useParams } from "../../custom_hooks/custom_hook";

export function Determine_Width_Accounting_for_Sidebar(): number
{
    let Graph_Type = Returning_Graph_Type_From_useParams();
    // console.log(Graph_Type)
    switch (Graph_Type)
    {
        case "heatmap":
            return innerWidth - 100;
        case "basic":
            return innerWidth - 105;
    };
    return innerWidth - 100;
    //TODO Need to fix the return value. Scatter and Heatmap look bad
    // return innerWidth - 100;
}
