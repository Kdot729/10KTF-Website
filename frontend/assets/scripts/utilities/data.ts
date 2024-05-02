import { All_Categories_Underscore_Delimiter } from "../type_aliases/nft";
import { Graph_Classification_Alias } from "../type_aliases/categories";
import { Index_Signature_JSON } from "../type_aliases/api/api";

export async function Retrieve_Data_from_Django_Rest_API(Type: Graph_Classification_Alias, NFT: All_Categories_Underscore_Delimiter): Promise<Index_Signature_JSON>
{
    let Domain_Name = window.location.hostname
    let response = await fetch(`http://${Domain_Name}/data/${Type}/${NFT}`);   
    return await response.json();
};

export function Slicing_if_Necessary<Arary_Type_Alias extends {length: number}>(Array_of_Values: Arary_Type_Alias): Arary_Type_Alias
{
    let Length_of_Data = Array_of_Values ? Array_of_Values.length : 0;

    //Note More than 20 is clutter, so that's why we're slicing when there's more than 20 bars
    if (Array.isArray(Array_of_Values) && Length_of_Data > 20)
    {
        return Array_of_Values.slice(0, 20) as unknown as Arary_Type_Alias;
    }
    else if (Array.isArray(Array_of_Values) && Length_of_Data <= 20)
    {
        return Array_of_Values;
    }
};