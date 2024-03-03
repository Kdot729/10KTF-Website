import { All_Categories_Underscore_Delimiter } from "../type_annotations/nft";
import { Month_Year } from "../type_annotations/graph/bar";
import { Graph_Classification_Annotation } from "../type_annotations/graph/graph";

export async function Retrieve_Data_from_Django_Rest_API(Type: Graph_Classification_Annotation, NFT: All_Categories_Underscore_Delimiter): Promise<any>
{
    let response = await fetch(`http://localhost:8000/data/${Type}/${NFT}`);   

    return await response.json();
}

export type Values = string[] | number[] | Month_Year[];

export function Determine_if_Data_Needs_to_be_Sliced(Array_of_Values: Values): Values | unknown
{
    let Length_of_Data = Array_of_Values ? Array_of_Values.length : 0;

    //Note More than 50 is clutter, so that's why we're slicing when there's more than 50 bars
    //TODO Need to make transactions and montly volume Data to Create Coordinates have an array instead of a dictionary. Slice doesn't work on a dictionary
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