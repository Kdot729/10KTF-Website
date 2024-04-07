import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"
import { Retrieve_Data_from_Django_Rest_API } from "../utilities/data";
import { URL_Params } from "../type_aliases/categories";
import { JSON_Keys } from "../type_aliases/api/nonstacked_rectangles";

export function useFetch_Array_of_Values<Type>(Which_Key: JSON_Keys): Type
{
    //TODO NEed to fix useState or Data_Used_to_Build_Graph[Which_Key]
    let [Array_of_Values, Set_Array_of_Values] = useState([]);
    const {Graph_Classification, NFT} = useParams<keyof URL_Params>() as unknown as URL_Params;

    useEffect(() => 
    {
        let Async_Function_to_Retrieve_Array_of_Values = 
        async () => 
        {
            let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Graph_Classification, NFT);
        
            Set_Array_of_Values(Data_Used_to_Build_Graph[Which_Key] as [])
        };
        Async_Function_to_Retrieve_Array_of_Values();
    }, []);

    return [Array_of_Values] as Type;
};

