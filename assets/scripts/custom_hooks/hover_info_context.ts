import { useContext, createContext, Context } from "react";

export let Hover_Info = createContext({});

export function Get_Hover_Context(): any
{
    return useContext(Hover_Info);
};