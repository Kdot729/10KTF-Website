import { Create_Y_Axis } from "../graph_UI/axis/y_axis";
import { Create_X_Axis } from "../graph_UI/axis/x_axis";
import { Create_Scatter_Coordinates } from "../graph_UI/scatter_coordinates";
import { useFetch_Data } from "../data/custom_hooks/custom_hook";
export function Default_Scatter_Component()
{

  let [Scatter_Data] = useFetch_Data();


  return (
          <>
            <Create_X_Axis />
            <Create_Y_Axis />
            {Scatter_Data ? <Create_Scatter_Coordinates data={Scatter_Data}/> : <></>} 
          </>
          )
}

