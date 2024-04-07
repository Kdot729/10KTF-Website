import { All_Categories_Underscore_Delimiter } from "../type_aliases/nft";
import { Graph_Classification_Alias } from "../type_aliases/categories";
import { Index_Signature_Scatter_JSON, Scatter_JSON} from "../type_aliases/api/nonstacked_rectangles";

export async function Retrieve_Data_from_Django_Rest_API(Type: Graph_Classification_Alias, NFT: All_Categories_Underscore_Delimiter): Promise<Index_Signature_Scatter_JSON>
{
    let Domain_Name = window.location.hostname
    let response = await fetch(`http://${Domain_Name}/data/${Type}/${NFT}`);   
    return await response.json();
};

export function Slicing_if_Necessary(Array_of_Values)
{
    let Length_of_Data = Array_of_Values ? Array_of_Values.length : 0;

    //Note More than 20 is clutter, so that's why we're slicing when there's more than 20 bars
    if (Array.isArray(Array_of_Values) && Length_of_Data > 20)
    {
        return Array_of_Values.slice(0, 20);
    }
    else if (Array.isArray(Array_of_Values) && Length_of_Data <= 20)
    {
        return Array_of_Values;
    }
    else if (!Array.isArray(Array_of_Values))
    {
        return Array_of_Values ? Object.fromEntries(Object.entries(Array_of_Values).slice(0, 20)) : [""]
    }
};