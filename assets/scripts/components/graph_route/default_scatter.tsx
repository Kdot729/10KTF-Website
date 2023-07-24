import { Create_X_Axis } from "../graph_UI/axis/scatter/x_axis";
import { Create_Y_Axis } from "../graph_UI/axis/scatter/y_axis"; 
import { Create_Scatter_Coordinates } from "../graph_UI/scatter_coordinates";
import { Create_Titles_for_Graph } from "../sidebar/container/titles";

export function Default_Scatter_Component()
{

  return (
          <>
            <Create_Titles_for_Graph />
            <Create_X_Axis />
            <Create_Y_Axis />
            <Create_Scatter_Coordinates />
          </>
          )
}

