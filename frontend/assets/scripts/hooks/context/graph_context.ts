
import { createContext, Context } from "react";
import { Capitalized_Graph_Classification_Alias, Graph_Classification_Alias } from "../../type_aliases/categories";

export type Generic_Axis_Info_Alias<X_Scale, Y_Scale> =  
{
    Graph_Classification: Graph_Classification_Alias; 
    Shift_to_the_Right: number;
    Function_of_X_Axis: X_Scale;
    Function_of_Y_Axis: Y_Scale;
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