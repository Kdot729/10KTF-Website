import { Create_X_Axis } from "../graph_UI/heatmap/x_axis";
import { Create_Y_Axis_for_Heatmap } from "../graph_UI/heatmap/y_axis";
import { Create_Heatmap } from "../graph_UI/heatmap/heatmap_coordinates";

export function Default_Heatmap_Component(): JSX.Element
{

  return  (
          <>
            <Create_X_Axis />
            <Create_Y_Axis_for_Heatmap />
            <Create_Heatmap />
          </>
          );
};