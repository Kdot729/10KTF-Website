import { useContext, createContext, Context } from "react";

export let Tooltip_Info = createContext(undefined);

export function Get_Tooltip_Info()
{
    return useContext(Tooltip_Info);
};