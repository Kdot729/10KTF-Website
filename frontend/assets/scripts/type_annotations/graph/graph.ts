export type Types_of_Graph = "basic" | "volume" | "transactions" | "heatmap";

export type Graph_Type = "basic" | "volume" | "transactions" | "heatmap";

export type Capitalize_Types_of_Graph = Capitalize<Types_of_Graph>

type Categories_of_Graph = "scatter" | "bar" | "heatmap";

export type Object_Entries_of_Graph = [Categories_of_Graph, Types_of_Graph[]];
