import { useContext, createContext, Context } from "react";
import { Data_Format_of_Basic_Scatter } from "../type_annotations/graph/scatter";
import { Graph_Type } from "../type_annotations/graph/graph";

interface Data_Passed_to_Tooltip_Provider
{
    X_Coordinate: number;
    Y_Coordinate: number;
    Dataset_of_Scatter: Data_Format_of_Basic_Scatter;
    Amount_of_Rows_for_Tooltip: number;
    Type: Graph_Type;
};

export let Tooltip_Info: Context<undefined | any> = createContext(undefined);

export function Get_Tooltip_Info(): Data_Passed_to_Tooltip_Provider
{
    return useContext(Tooltip_Info);
};