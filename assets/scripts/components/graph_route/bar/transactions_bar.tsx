import { Create_Titles_for_Graph } from "../../sidebar/container/titles";
import { Create_X_Axis_Transactions_Bar } from "../../graph_UI/axis/bar/transactions/x_axis";
import { Create_Y_Axis_Bar } from "../../graph_UI/axis/bar/transactions/y_axis";
import { Create_Bar_Coordinates } from "../../graph_UI/transactions_coordinates";
export function Transactions_Bar_Component() 
{
  console.log("In Transactions_Bar_Component")

  return (<>
            <Create_Titles_for_Graph />
            <Create_X_Axis_Transactions_Bar />
            <Create_Y_Axis_Bar />
            <Create_Bar_Coordinates />
          </>)

}