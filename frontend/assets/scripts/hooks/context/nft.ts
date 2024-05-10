import { useContext, createContext } from "react";
import { Context } from "react";
import { All_Lowercase_Underscore_NFTs } from "../../type_aliases/nft";

export let List_of_NFTs = createContext([]);

export let Specific_NFT_in_Category = createContext(undefined);

export const Get_Specific_NFT_in_Category = (): All_Lowercase_Underscore_NFTs =>
{
    return useContext(Specific_NFT_in_Category);
};

export const Custom_Use_Context = <Context_Type_Alias>(Context: Context<any>): Context<Context_Type_Alias> extends Context_Type_Alias[] ? Context_Type_Alias : any[] =>
{
    return useContext(Context)
}