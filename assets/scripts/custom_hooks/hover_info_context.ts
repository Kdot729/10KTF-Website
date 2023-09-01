import { useContext, createContext, Context } from "react";

export let Hover_Info = createContext(undefined);

export function Get_Hover_Context()
{
    return useContext(Hover_Info);
};