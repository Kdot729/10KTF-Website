import { useParams } from "react-router-dom"
import { Retrieve_Data_from_Django_Rest_API } from "../utilities/data";
import { URL_Params } from "../type_aliases/categories";
import { JSON_Literals } from "../type_aliases/api/api";
import { useQuery } from "react-query";

export const useFetch_Array_of_Values = <Type>(Key: JSON_Literals): Type[] | [[]] =>
{
    const {Graph_Classification, NFT} = useParams<keyof URL_Params>() as unknown as URL_Params;
    const {data, status} = useQuery("Fetch", () => Retrieve_Data_from_Django_Rest_API(Graph_Classification, NFT))

    return status != "success" ? [[]] : [data[Key]] as Type[]
}

