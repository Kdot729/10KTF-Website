
import { useContext, createContext, Context } from "react";

//Note Graph_Info is the X and Y Axis Generator and coordinates
export let Graph_Info = createContext(undefined);

export function Get_Graph_Context() 
{
    return useContext(Graph_Info);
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