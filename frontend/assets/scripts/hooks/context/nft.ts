import { useContext, createContext } from "react";
import { Underscore_Lowercase_NFT, Lowercase_NFTs_in_Category } from "../../type_aliases/nft";

export let List_of_NFTs = createContext([]);

export function Get_NFTs_in_Category(): Lowercase_NFTs_in_Category
{
    return useContext(List_of_NFTs);
};

export let Specific_NFT_in_Category = createContext(undefined);

export function Get_Specific_NFT_in_Category(): Underscore_Lowercase_NFT
{
    return useContext(Specific_NFT_in_Category);
};