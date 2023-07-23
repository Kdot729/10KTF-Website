import { Create_Y_Axis } from "../graph_UI/axis/y_axis";
import { Create_X_Axis } from "../graph_UI/axis/x_axis";
import { Create_Scatter_Coordinates } from "../graph_UI/scatter_coordinates";

export function Default_Scatter_Component()
{

  return (
          <>
            <Create_X_Axis />
            <Create_Y_Axis />
            <Create_Scatter_Coordinates />
          </>
          )
}

