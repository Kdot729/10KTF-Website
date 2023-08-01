import { Returning_Graph_Type_From_useParams } from "../../graph_UI/axis/helper"
import { Create_X_Axis_Transactions_Bar } from "../../graph_UI/axis/bar/x_axis";
import { Create_Y_Axis_Bar } from "../../graph_UI/axis/bar/y_axis";
import { Create_Bar_Coordinates } from "../../graph_UI/coordinates.tsx/bar_coordinates";
import { Create_Titles_for_Graph } from "../../sidebar/container/titles";
export function Routing_Bar()
{


    let Data_Info = Determine_Data_Info();

    return (<>
        <Create_Titles_for_Graph />
        <Create_X_Axis_Transactions_Bar graph_info={Data_Info}/>
        <Create_Y_Axis_Bar graph_info={Data_Info}/>
        <Create_Bar_Coordinates graph_info={Data_Info}/>
      </>)


}

function Determine_Data_Info()
{
    let Type = Returning_Graph_Type_From_useParams();


    if (Type == "volume")
    {
        return {
                    Type: "volume",
                    X_Axis_Variable: "Month Year",
                    Y_Axis_Variable: "Total Month Sum",
                    Translate_X_Group_Y_Parameter: 0,
                    Upper_Bound_of_Range: innerHeight - 95,
                    Translate_Y_Group_Number_to_Subtract: 0
                }
    }
    else if (Type == "transactions")
    {
        return {
                    Type: "transactions",
                    X_Axis_Variable: "Address",
                    Y_Axis_Variable: "Total Transactions",
                    Translate_X_Group_Y_Parameter: -35,
                    Upper_Bound_of_Range: innerHeight - 125,
                    Translate_Y_Group_Number_to_Subtract: 5
                }
    }
}