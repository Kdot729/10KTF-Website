export type Graph_Type = "basic" | "volume" | "transactions" | "heatmap";

export type Capitalized_Graph_Type = Capitalize<Graph_Type>

type Graph_Category = "scatter" | "bar" | "heatmap";

type Capitalized_Graph_Category = Capitalize<Graph_Category>;

export type Graph_Groupings = [Capitalized_Graph_Category, Graph_Type[]];
