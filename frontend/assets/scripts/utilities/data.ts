import { Lowercased_Graph_Classification } from "../type_aliases/categories";
import { Index_Signature_JSON } from "../type_aliases/api/api";
import { All_Lowercase_Underscore_NFTs } from "../type_aliases/nft";
import axios from "axios";

export async function Retrieve_Data_from_Django_Rest_API(Type: Lowercased_Graph_Classification, NFT: All_Lowercase_Underscore_NFTs): Promise<Index_Signature_JSON>
{

    const Domain_Name = window.location.hostname
    const {data} = await axios.get(`http://${Domain_Name}/data/${Type}/${NFT}`)

    return await data

}

export function Slicing_if_Necessary<Array_Type_Alias extends {length: number}>(Array_of_Values: Array_Type_Alias): Array_Type_Alias
{
    let Length_of_Data = Array_of_Values ? Array_of_Values.length : 0;

    //Note More than 20 is clutter, so that's why we're slicing when there's more than 20 bars
    if (Array.isArray(Array_of_Values) && Length_of_Data > 20)
    {
        return Array_of_Values.slice(0, 20) as unknown as Array_Type_Alias;
    }
    else if (Array.isArray(Array_of_Values) && Length_of_Data <= 20)
    {
        return Array_of_Values;
    }
};