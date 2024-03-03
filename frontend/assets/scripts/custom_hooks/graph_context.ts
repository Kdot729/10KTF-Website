
import { useContext, createContext, Context } from "react";
import { Capitalized_Graph_Classification_Annotation } from "../type_annotations/graph/graph";

export let Axis_Info = createContext(undefined);

export function Get_Axis_Context()
{
    return useContext(Axis_Info);
};


interface Interface_Graph_Categories
{
    Scatter: Extract<Capitalized_Graph_Classification_Annotation, "Basic">[];
    Bar: Extract<Capitalized_Graph_Classification_Annotation, "Volume" | "Transactions">[];
    Heatmap: Extract<Capitalized_Graph_Classification_Annotation, "Heatmap">[];
};

export let Graph_Categories: Context<Interface_Graph_Categories> = createContext(
{
    "Scatter": ["Basic"],
    "Bar": ["Volume", "Transactions"],
    "Heatmap": ["Heatmap"]
});

export function Get_Graph_Categories(): Interface_Graph_Categories
{
    return useContext(Graph_Categories);
};