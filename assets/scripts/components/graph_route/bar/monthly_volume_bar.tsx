import { Create_X_Axis_Transactions_Bar } from "../../graph_UI/axis/bar/generic_bar_x_axis";
import { Create_Y_Axis_Bar } from "../../graph_UI/axis/bar/generic_bar_y_axis";
import { Create_Bar_Coordinates } from "../../graph_UI/coordinates.tsx/bar_coordinates";
import { Create_Titles_for_Graph } from "../../sidebar/container/titles";

export function Monthly_Volume_Bar_Component()
{
  let Specific_Data_for_Transactions_Bar = {
                                            Type: "volume",
                                            X_Axis_Variable: "Month Year",
                                            Y_Axis_Variable: "Total Month Sum",
                                            }

  return (
          <>
            <Create_Titles_for_Graph />
            <Create_X_Axis_Transactions_Bar type="volume" index_dictionary="Month Year"/>
            <Create_Y_Axis_Bar type="volume" index_dictionary="Total Month Sum"/>
            <Create_Bar_Coordinates type="volume" x_index_dictionary="Month Year" index_dictionary="Total Month Sum"/>
          </>
          )
}