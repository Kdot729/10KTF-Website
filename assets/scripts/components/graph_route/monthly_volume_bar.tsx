import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import { Retrieve_Data_from_Django_Rest_API } from "../data/data";
import { Extract_Upper_Bound_of_Data} from "../data/manipulation";


export function Monthly_Volume_Bar_Component()
{

  let [Scatter_Data, Set_Scatter_Data] = useState("");
  let [Maximum_X_Value, Set_Maximum_X_Value] = useState(null)
  let [X_Axis_Generator, Set_X_Axis_Generator] = useState(null);
  let [Y_Axis_Generator, Set_Y_Axis_Generator] = useState(null);
  
  let { NFT } = useParams()
  
  useEffect(() => 
  {
    let Retrieve_Data = 
    async () => 
    {
      let data = await Retrieve_Data_from_Django_Rest_API(NFT);
      Set_Scatter_Data(await data);

      let Upper_Bound = await Extract_Upper_Bound_of_Data(await data, "ETH");
      Set_Maximum_X_Value(Upper_Bound)
      console.log(Upper_Bound)

      // Set_X_Axis_Generator(Generate_X_Axis());
      // Set_Y_Axis_Generator(Generate_Y_Axis(Upper_Bound))
    };
    Retrieve_Data();
  }, []);

  return (
          <>
            {/* <Create_X_Axis />
            <Create_Y_Axis max={Maximum_X_Value}/>
            {Scatter_Data ? <Create_Scatter_Coordinates data={Scatter_Data}/> : <></>} */}
            
          </>
          )
}