import { useState, useEffect,  } from "react";
import { Create_Y_Axis } from "../graph_UI/axis/y_axis";
import { Create_X_Axis } from "../graph_UI/axis/x_axis";
import { Create_Scatter_Coordinates } from "../graph_UI/coordinates";
import { Retrieve_Data_from_Django_Rest_API } from "../data/data";
import { useParams } from "react-router-dom"
export function Default_Scatter_Component()
{

  let [Scatter_Data, Set_Scatter_Data] = useState("");
  let { NFT } = useParams()
  useEffect(() => 
  {
    let Retrieve_Data = 
    async () => 
    {
      let data = await Retrieve_Data_from_Django_Rest_API(NFT);
      Set_Scatter_Data(await data);

    };
    Retrieve_Data();
  }, []);


  return (
          <>
            <Create_X_Axis />
            <Create_Y_Axis />
          {Scatter_Data ? <Create_Scatter_Coordinates data={Scatter_Data}/> : <></>} 
          </>
          )
}

