
import { useContext, createContext, Context } from "react";

export let Axis_Info = createContext(undefined);

export function Get_Axis_Context()
{
    return useContext(Axis_Info);
};

type Scatter_Specific = "Basic";
type Bar_Specific = "Volume" | "Transactions";
type Heatmap_Specific = "Heatmap";

interface Interface_Graph_Categories
{
    Scatter: Scatter_Specific[];
    Bar: Bar_Specific[];
    Heatmap: Heatmap_Specific[];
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