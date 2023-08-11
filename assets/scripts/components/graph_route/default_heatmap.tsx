import { Create_Titles_for_Graph } from "../sidebar/container/titles";
import { Create_X_Axis } from "../graph_UI/axis/heatmap/x_axis";
import { Create_Y_Axis_for_Heatmap } from "../graph_UI/axis/heatmap/y_axis";
import { Create_Heatmap } from "../graph_UI/coordinates.tsx/heatmap_coordinates";
export function Default_Heatmap_Component() 
{

  return(<>
        <Create_Titles_for_Graph />
        <Create_X_Axis />
        <Create_Y_Axis_for_Heatmap />
        <Create_Heatmap />
        </>)

}