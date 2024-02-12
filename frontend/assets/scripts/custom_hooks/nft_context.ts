import { useContext, createContext, Context } from "react";
import { Single_NFT_in_Category_Underscore_Delimiter, All_Categories_Underscore_Delimiter } from "../type_annotations/nft";

export let List_of_NFTs = createContext([]);

export function Get_NFTs_in_Category(): All_Categories_Underscore_Delimiter 
{
  return useContext(List_of_NFTs);
};

export let Specific_NFT_in_Category = createContext(undefined);

export function Get_Specific_NFT_in_Category(): Single_NFT_in_Category_Underscore_Delimiter
{
  return useContext(Specific_NFT_in_Category);
};