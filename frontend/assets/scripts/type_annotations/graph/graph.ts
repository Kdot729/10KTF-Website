export type Graph_Type = "basic" | "volume" | "transactions" | "heatmap";

export type Capitalized_Graph_Type = Capitalize<Graph_Type>

type Categories_of_Graph = "scatter" | "bar" | "heatmap";

type Capitalized_Categories_of_Graph = Capitalize<Categories_of_Graph>;

export type Object_Entries_of_Graph = [Capitalized_Categories_of_Graph, Graph_Type[]];
