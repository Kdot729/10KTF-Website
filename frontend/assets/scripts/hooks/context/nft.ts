import { useContext, createContext } from "react";
import { Context } from "react";

export let List_of_NFTs = createContext([]);

export let Specific_NFT_in_Category = createContext(undefined);

export const Custom_Use_Context = <Context_Type_Alias>(Context: Context<any>): Context<Context_Type_Alias> extends any[] ? Context_Type_Alias[] : Context_Type_Alias =>
{
    return useContext(Context)
}