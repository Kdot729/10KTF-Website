import { Create_X_Axis_Transactions_Bar } from "../../graph_UI/axis/bar/generic_bar_x_axis";
import { Create_Y_Axis_Bar } from "../../graph_UI/axis/bar/generic_bar_y_axis";
import { Create_Bar_Coordinates } from "../../graph_UI/coordinates.tsx/bar_coordinates";
import { Create_Titles_for_Graph } from "../../sidebar/container/titles";


export function Transactions_Bar_Component() 
{
  let Specific_Data_for_Transactions_Bar = {
                                            Type: "transactions",
                                            X_Axis_Variable: "Address",
                                            Y_Axis_Variable: "Total Transactions",
                                            }
  return (<>
            <Create_Titles_for_Graph />
            <Create_X_Axis_Transactions_Bar graph_info={Specific_Data_for_Transactions_Bar}/>
            <Create_Y_Axis_Bar graph_info={Specific_Data_for_Transactions_Bar}/>
            <Create_Bar_Coordinates graph_info={Specific_Data_for_Transactions_Bar}/>
          </>)
}