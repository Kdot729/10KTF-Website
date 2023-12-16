
import { useContext, createContext, Context } from "react";
import { ScaleBand, ScaleLinear, ScaleTime } from "d3"; 


interface Graph_Context
{
    Type: "volume" | "transactions" | "basic";
    Function_of_X_Axis: ScaleBand<string> | ScaleTime<number, number, never>;
    Function_of_Y_Axis: ScaleLinear<number, number, never>;
};

export let Graph_Info = createContext(undefined);


export function Get_Graph_Context(): Graph_Context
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