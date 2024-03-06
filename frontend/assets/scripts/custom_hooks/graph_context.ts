
import { useContext, createContext, Context } from "react";
import { Capitalized_Graph_Classification_Alias, Graph_Classification_Alias } from "../type_aliases/graph/categories";
import { ScaleBand, ScaleLinear, ScaleTime } from "d3";

export let Axis_Info = createContext(undefined);

type Axis_Info_Alias =  {
                            Graph_Classification?: Graph_Classification_Alias; 
                            Shift_to_the_Right?: number;
                            Function_of_X_Axis?: ScaleTime<number, number, never> | ScaleBand<string>;
                            Function_of_Y_Axis?: ScaleLinear<number, number, never>;
                        };

export function Get_Axis_Context(): Axis_Info_Alias
{
    return useContext(Axis_Info);
};

interface Graph_Categories_Alias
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