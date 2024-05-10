import { useContext, createContext } from "react";
import { Context } from "react";
import { All_Lowercase_Underscore_NFTs, Underscore_NFTs_Per_Category, All_Capitalized_Underscore_NFTs } from "../../type_aliases/nft";

export let List_of_NFTs = createContext([]);

export const Get_NFTs_in_Category = (): Underscore_NFTs_Per_Category extends All_Capitalized_Underscore_NFTs[] ? Underscore_NFTs_Per_Category : any[] =>
{
    return useContext(List_of_NFTs);
};

export let Specific_NFT_in_Category = createContext(undefined);

export const Get_Specific_NFT_in_Category = (): All_Lowercase_Underscore_NFTs =>
{
    return useContext(Specific_NFT_in_Category);
};

export const Custom_Use_Context = <Context_Type_Alias>(Context: Context<any>): Context<Context_Type_Alias> extends Context_Type_Alias[] ? Context_Type_Alias : any[] =>
{
    return useContext(Context)
}