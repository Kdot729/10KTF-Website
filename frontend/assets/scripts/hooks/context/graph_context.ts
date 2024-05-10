
import { useContext, createContext, Context } from "react";
import { Capitalized_Graph_Classification_Alias, Graph_Classification_Alias } from "../../type_aliases/categories";

export let Axis_Info = createContext(undefined);

export type Generic_Axis_Info_Alias<X_Scale, Y_Scale> =  
{
    Graph_Classification: Graph_Classification_Alias; 
    Shift_to_the_Right: number;
    Function_of_X_Axis: X_Scale;
    Function_of_Y_Axis: Y_Scale;
};

export function Get_Axis_Context<X_Scale, Y_Scale>(): Generic_Axis_Info_Alias<X_Scale, Y_Scale>
{
    return useContext(Axis_Info);
};

export interface Graph_Categories_Alias
{
    Scatter: Extract<Capitalized_Graph_Classification_Alias, "Basic">[];
    Bar: Extract<Capitalized_Graph_Classification_Alias, "Volume" | "Transactions">[];
    Heatmap: Extract<Capitalized_Graph_Classification_Alias, "Heatmap">[];
};

export let Graph_Categories: Context<Graph_Categories_Alias> = createContext(
{
    Scatter: ["Basic"],
    Bar: ["Volume", "Transactions"],
    Heatmap: ["Heatmap"]
});

export function Get_Graph_Categories(): Graph_Categories_Alias
{
    return useContext(Graph_Categories);
};