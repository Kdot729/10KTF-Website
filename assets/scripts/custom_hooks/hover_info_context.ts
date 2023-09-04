import { useContext, createContext, Context } from "react";

export type Scatter_Columns_Names = "Date" | "Hash" | "ETH" | "Seller" | "Buyer";


interface Hover_Info_Attributes
{
    Column_Name: Scatter_Columns_Names,
    Value_of_Column: string | number,
};

export let Hover_Info = createContext(undefined);

export function Get_Hover_Context(): Hover_Info_Attributes | undefined
{
    return useContext(Hover_Info) as (Hover_Info_Attributes | undefined);
};