import { Create_Titles_for_Graph } from "../sidebar/container/titles";
import { Create_X_Axis } from "../graph_UI/axis/heatmap/x_axis";
export function Default_Heatmap_Component() 
{

  return(<>
        <Create_Titles_for_Graph />
        <Create_X_Axis />
        </>)

}