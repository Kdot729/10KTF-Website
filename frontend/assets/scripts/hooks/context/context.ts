import { createContext, useContext, Context } from "react";
import { Array_Context_Alias, Undefined_Context_Alias } from "../../type_aliases/context";
import { Graph_Categories_Alias } from "../../type_aliases/categories";

export const Use_Context = <Parameter extends Context<any>, Return>(Array: Parameter): Return => {return useContext(Array)}

export const Undefined_Context: Undefined_Context_Alias = createContext(undefined)

export const Array_Context: Array_Context_Alias = createContext([])

export let Graph_Categories: Context<Graph_Categories_Alias> = createContext(
    {
        Scatter: ["Basic"],
        Bar: ["Volume", "Transactions"],
        Heatmap: ["Heatmap"]
    });