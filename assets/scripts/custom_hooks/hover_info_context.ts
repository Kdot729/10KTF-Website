import { useContext, createContext, Context } from "react";

interface Hover_Info_Attributes
{
    Column_Name: string,
    Value_of_Column: string | number,
}
export let Hover_Info = createContext(undefined);

export function Get_Hover_Context(): Hover_Info_Attributes | undefined
{
    return useContext(Hover_Info) as (Hover_Info_Attributes | undefined);
};