import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"
import { Retrieve_Data_from_Django_Rest_API } from "../data";

export const useFetch = () => 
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

export default useFetch;