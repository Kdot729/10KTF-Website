
import { useContext, createContext, Context } from "react";
import { Capitalized_Graph_Classification_Annotation } from "../type_aliases/graph/categories";

export let Axis_Info = createContext(undefined);

export function Get_Axis_Context()
{
    return useContext(Axis_Info);
};

interface Graph_Categories_Annotation
{
    Scatter: Extract<Capitalized_Graph_Classification_Annotation, "Basic">[];
    Bar: Extract<Capitalized_Graph_Classification_Annotation, "Volume" | "Transactions">[];
    Heatmap: Extract<Capitalized_Graph_Classification_Annotation, "Heatmap">[];
};

export let Graph_Categories: Context<Graph_Categories_Annotation> = createContext(
{
    Scatter: ["Basic"],
    Bar: ["Volume", "Transactions"],
    Heatmap: ["Heatmap"]
});

export function Get_Graph_Categories(): Graph_Categories_Annotation
{
    return useContext(Graph_Categories);
};