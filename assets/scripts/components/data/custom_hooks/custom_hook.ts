import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"
import { Retrieve_Data_from_Django_Rest_API } from "../data";
import { Extract_Upper_Bound_of_Data } from "../manipulation";
import { Generate_Y_Axis } from "../../graph_UI/axis/y_axis";
export function useFetch()
{
  const [data, setData] = useState(null);

  let { NFT } = useParams()

  useEffect(() => 
  {
    let Retrieve_Data = 
    async () => 
    {
      let data = await Retrieve_Data_from_Django_Rest_API(NFT);
      setData(await data);
    };
    Retrieve_Data();
  }, []);

  return [data];
};


export function useFetch_and_Get_Max_Value()
{

    const [max, setMax] = useState(null);
    let { NFT } = useParams()

    useEffect(() => 
    {
      let Get_Max = 
      async () => 
      {
        let data = await Retrieve_Data_from_Django_Rest_API(NFT);
        setMax(await Extract_Upper_Bound_of_Data(await data, "ETH"));
      };
      Get_Max();
    }, []);

    return [max]
}

export function useFetch_and_Get_Y_Axis_Generator()
{

    const [Y_Axis_Generator, setY_Axis_Generator] = useState(null);

    useEffect(() => 
    {
      let Get_Y_Axis_Generator = 
      async () => 
      {
        let Y_Axis_Generator = Generate_Y_Axis();
        
        setY_Axis_Generator(Y_Axis_Generator);
      };
      Get_Y_Axis_Generator();
    }, []);

    return [Y_Axis_Generator]
}
