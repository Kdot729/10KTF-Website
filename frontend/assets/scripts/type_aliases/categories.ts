import { Getting_Value_of_Type_Alias } from "./generic";
import { All_Lowercase_Underscore_NFTs } from "./nft";

export const Graph_Categories = 
{
    Scatter: ["Basic"],
    Bar: ["Volume", "Transactions"],
    Heatmap: ["Heatmap"]
} as const

export interface Graph_Categories_Alias
{
    Scatter: Extract<Capitalized_Graph_Classification_Alias, "Basic">[];
    Bar: Extract<Capitalized_Graph_Classification_Alias, "Volume" | "Transactions">[];
    Heatmap: Extract<Capitalized_Graph_Classification_Alias, "Heatmap">[];
}

export type Graph_Classification_Alias = "basic" | "volume" | "transactions" | "heatmap";

export type Capitalized_Graph_Classification_Alias = Capitalize<Graph_Classification_Alias>

type Graph_Category = "scatter" | "bar" | "heatmap";

export type Capitalized_Graph_Category = Capitalize<Graph_Category>;

export type Graph_Groupings = [Capitalized_Graph_Category, Graph_Classification_Alias[]];

export type URL_Params = 
{
    readonly Graph_Classification: Graph_Classification_Alias;
    readonly NFT: All_Lowercase_Underscore_NFTs;
};

export type Graph_Classification_Parmas = Pick<URL_Params, "Graph_Classification">;