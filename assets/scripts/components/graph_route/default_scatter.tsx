import { useParams, useOutletContext } from "react-router-dom"

import { Load_Data } from "../data/data";
import { Create_Y_Axis } from "../graph_UI/axis/y_axis";
import { X_Axis } from "../graph_UI/axis/x_axis";
import { Extract_Upper_Bound_of_Data} from "../data/manipulation";
export function Default_Scatter_Component(props: any) 
{


  let { NFT } = useParams()
  

  let data = Load_Data(NFT);



  let Upper_Bound = Extract_Upper_Bound_of_Data(data, "ETH");
  // let testing = <path className='ok'></path>



  return (
          <>
            <X_Axis/>
            <Create_Y_Axis />
          </>
          )

}

async function Bridge_for_Upper_Bound(data: any)
{
  let Upper_Bound = await Extract_Upper_Bound_of_Data(await data, "ETH");

  return Upper_Bound
}