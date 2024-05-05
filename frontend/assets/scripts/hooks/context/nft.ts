import { useContext, createContext } from "react";
import { Underscore_NFT, All_Categories_Underscore_Delimiter } from "../../type_aliases/nft";

export let List_of_NFTs = createContext([]);

export function Get_NFTs_in_Category(): All_Categories_Underscore_Delimiter 
{
    return useContext(List_of_NFTs);
};

export let Specific_NFT_in_Category = createContext(undefined);

export function Get_Specific_NFT_in_Category(): Underscore_NFT
{
    return useContext(Specific_NFT_in_Category);
};