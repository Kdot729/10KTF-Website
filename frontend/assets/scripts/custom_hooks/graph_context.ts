
import { useContext, createContext, Context } from "react";
import { Capitalized_Graph_Classification_Alias, Graph_Classification_Alias } from "../type_aliases/graph/categories";
import { ScaleBand, ScaleLinear, ScaleTime } from "d3";

export let Axis_Info = createContext(undefined);

type Remove_Value<Type, Value> = {
    [Key in keyof Type]: Exclude<Type[Key], Value>
}

//TODO Instead of hard coding scale. Sould I have a generic where you pass in the scale for Function_of_X_Axis and Function_of_Y_Axis
type Axis_Info_Alias =  {
                            Graph_Classification: Graph_Classification_Alias; 
                            Shift_to_the_Right: number;
                            Function_of_X_Axis: ScaleTime<number, number, never> | ScaleBand<string>;
                            Function_of_Y_Axis: ScaleLinear<number, number, never>;
                        };

type Pick_X_Axis = Pick<Axis_Info_Alias, "Function_of_X_Axis">;

type Only_ScaleTime =  Remove_Value<Pick_X_Axis, ScaleTime<number, number, never>>;

type Remove = Omit<Axis_Info_Alias, "Function_of_X_Axis">

export type Axis_Info_With_Specified_X_Axis = Remove & Only_ScaleTime;


export type Specifiy_X_Axis_Scale<D3_Scale> =   Omit<Axis_Info_Alias, "Function_of_X_Axis"> & 
                                                Remove_Value<Pick_X_Axis, D3_Scale>


export type Generic_Axis_Info_Alias<X_Scale, Y_Scale> =  {
    Graph_Classification: Graph_Classification_Alias; 
    Shift_to_the_Right: number;
    Function_of_X_Axis: X_Scale;
    Function_of_Y_Axis: Y_Scale;
};

export type Exclude_Certain_Keys = Pick<Axis_Info_With_Specified_X_Axis, "Function_of_X_Axis" | "Shift_to_the_Right">



export function Get_Axis_Context<X_Scale, Y_Scale>(): Generic_Axis_Info_Alias<X_Scale, Y_Scale>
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