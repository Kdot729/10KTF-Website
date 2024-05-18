import { useContext, createContext, Context } from "react";
import { Index_Signature_Scatter } from "../../type_aliases/api/nonstacked_rectangles";
import { Lowercased_Graph_Classification } from "../../type_aliases/categories";

interface Data_Passed_to_Tooltip_Provider
{
    X_Coordinate: number;
    Y_Coordinate: number;
    Dataset_of_Scatter: Index_Signature_Scatter;
    Amount_of_Rows_for_Tooltip: number;
    Graph_Classification: Lowercased_Graph_Classification;
};

export let Tooltip_Info: Context<undefined | any> = createContext(undefined);

export function Get_Tooltip_Info(): Data_Passed_to_Tooltip_Provider
{
    return useContext(Tooltip_Info);
};