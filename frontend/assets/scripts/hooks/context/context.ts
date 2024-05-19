import { createContext, useContext, Context } from "react";
import { Array_Context_Alias, Undefined_Context_Alias } from "../../type_aliases/context";
import { All_Lowercase_Underscore_NFTs } from "../../type_aliases/nft";

export const Use_Context = <Parameter extends Context<any>, Return>(Array: Parameter): Return => {return useContext(Array)}

export const Undefined_Context: Undefined_Context_Alias = createContext(undefined)

export const Array_Context: Array_Context_Alias = createContext([])

export const Specific_NFT_Context = () => {return Use_Context<Undefined_Context_Alias, All_Lowercase_Underscore_NFTs>(Undefined_Context)}