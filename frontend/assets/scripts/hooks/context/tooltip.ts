import { useContext, createContext, Context } from "react";
import { Data_Format_of_Basic_Scatter } from "../../type_aliases/api/nonstacked_rectangles";
import { Graph_Classification_Alias } from "../../type_aliases/categories";

interface Data_Passed_to_Tooltip_Provider
{
    X_Coordinate: number;
    Y_Coordinate: number;
    Dataset_of_Scatter: Data_Format_of_Basic_Scatter;
    Amount_of_Rows_for_Tooltip: number;
    Graph_Classification: Graph_Classification_Alias;
};

export let Tooltip_Info: Context<undefined | any> = createContext(undefined);

export function Get_Tooltip_Info(): Data_Passed_to_Tooltip_Provider
{
    return useContext(Tooltip_Info);
};