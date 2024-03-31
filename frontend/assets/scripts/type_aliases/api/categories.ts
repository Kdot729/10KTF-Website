import { All_Categories_Underscore_Delimiter } from "../nft";

export type Graph_Classification_Alias = "basic" | "volume" | "transactions" | "heatmap";

export type Capitalized_Graph_Classification_Alias = Capitalize<Graph_Classification_Alias>

type Graph_Category = "scatter" | "bar" | "heatmap";

export type Capitalized_Graph_Category = Capitalize<Graph_Category>;

export type Graph_Groupings = [Capitalized_Graph_Category, Graph_Classification_Alias[]];

export type URL_Params = 
{
    readonly Graph_Classification: Graph_Classification_Alias;
    readonly NFT: All_Categories_Underscore_Delimiter;
};

export type Graph_Classification_Parmas = Pick<URL_Params, "Graph_Classification">;