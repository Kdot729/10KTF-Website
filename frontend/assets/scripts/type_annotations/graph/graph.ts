export type Graph_Classification_Annotation = "basic" | "volume" | "transactions" | "heatmap";

export type Capitalized_Graph_Classification_Annotation = Capitalize<Graph_Classification_Annotation>

type Graph_Category = "scatter" | "bar" | "heatmap";

export type Capitalized_Graph_Category = Capitalize<Graph_Category>;

export type Graph_Groupings = [Capitalized_Graph_Category, Graph_Classification_Annotation[]];
