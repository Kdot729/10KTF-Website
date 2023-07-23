import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"
import { Retrieve_Data_from_Django_Rest_API } from "../data";
import { Extract_Upper_Bound_from_Data } from "../manipulation";
import { Generate_Y_Axis } from "../../graph_UI/axis/y_axis";
import { Loop_Through_Data } from "../manipulation";
export function useFetch_Data()
{
  let [Data_Used_to_Build_Graph, Set_Data_Used_to_Build_Graph] = useState(null);

  let { Type, NFT } = useParams()

  useEffect(() => 
  {
    let Async_Function_to_Retrieve_Data = 
    async () => 
    {
      let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Type, NFT);
      Set_Data_Used_to_Build_Graph(await Data_Used_to_Build_Graph);
    };
    Async_Function_to_Retrieve_Data();
  }, []);

  return [Data_Used_to_Build_Graph];
};


export function useFetch_Upper_Bound()
{

    let [Upper_Bound, Set_Upper_Bound] = useState(null);
    let { Type, NFT } = useParams()

    useEffect(() => 
    {
      let Async_Function_to_Retrieve_Upper_Bound = 
      async () => 
      {
        let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Type, NFT);
        Set_Upper_Bound(await Extract_Upper_Bound_from_Data(await Data_Used_to_Build_Graph, "ETH"));
      };
      Async_Function_to_Retrieve_Upper_Bound();
    }, []);

    return [Upper_Bound]
}

export function useFetch_Array_of_Values(String_to_Index: string)
{

    let [Array_of_Values, Set_Array_of_Values] = useState(null);
    let { Type, NFT } = useParams()

    useEffect(() => 
    {
      let Async_Function_to_Retrieve_Array_of_Values = 
      async () => 
      {
        let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Type, NFT);
        Set_Array_of_Values(await Loop_Through_Data(Data_Used_to_Build_Graph, String_to_Index))

      };
      Async_Function_to_Retrieve_Array_of_Values();
    }, []);

    return [Array_of_Values]
}

