import { Create_X_Axis } from "../graph_UI/scatter/axis/x_axis";
import { Create_Y_Axis } from "../graph_UI/scatter/axis/y_axis"; 
import { Setup_Coordinates } from "../graph_UI/scatter/coordinates/setup_coordinates";
import { Create_Titles_for_Graph } from "../graph_UI/title/titles";

export function Default_Scatter_Component()
{

  return (
          <>
            <Create_Titles_for_Graph />
            <Create_X_Axis />
            <Create_Y_Axis />
            <Setup_Coordinates />
          </>
          )
}

