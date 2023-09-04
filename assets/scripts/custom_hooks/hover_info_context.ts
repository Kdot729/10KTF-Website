import { useContext, createContext, Context } from "react";
import { Data_Format_of_Basic_Scatter } from "../components/graph_UI/scatter/setup_coordinates";

export type Scatter_Columns_Names = keyof Data_Format_of_Basic_Scatter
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