import { Create_X_Axis_Bar } from "../graph_UI/axis/bar/volume/x_axis";
import { Create_Y_Axis_Bar } from "../graph_UI/axis/bar/volume/y_axis";
import { Create_Bar_Coordinates } from "../graph_UI/bar_coordinates";
import { Create_Titles_for_Graph } from "../sidebar/container/titles";
import { useParams } from "react-router-dom"
export function Monthly_Volume_Bar_Component()
{

  let { Type, NFT } = useParams();
  console.log(Type, NFT)
  return (
          <>
            <Create_Titles_for_Graph />
            <Create_X_Axis_Bar />
            <Create_Y_Axis_Bar />
            <Create_Bar_Coordinates />
          </>
          )
}