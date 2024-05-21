import { Getting_Value_of_Type_Alias } from "./generic";
import { All_Lowercase_Underscore_NFTs } from "./nft";

export const Graph_Categories = 
{
    Scatter: ["Basic"],
    Bar: ["Volume", "Transactions"],
    Heatmap: ["Heatmap"]
} as const


export type Graph_Categories_Typeof = typeof Graph_Categories
type Capitalized_Graph_Categories_Keyof = keyof Graph_Categories_Typeof
type Graph_Classification_Union = Getting_Value_of_Type_Alias<Graph_Categories_Typeof>

type Lowercased_Graph_Categories = Lowercase<keyof Graph_Categories_Typeof>
export type Capitalized_Graph_Classification = Getting_Value_of_Type_Alias<Graph_Categories_Typeof>[number]

//#region Literals
type Scatter_Literal = Extract<Lowercased_Graph_Categories, "scatter"> & Extract<Lowercased_Graph_Classification, "scatter">
type Bar_Literal = Extract<Lowercased_Graph_Categories, "bar">
type Transactions_Literal = Extract<Lowercased_Graph_Classification, "transactions">
type Volume_Literal = Extract<Lowercased_Graph_Classification, "volume">
type Heatmap_Literal = Extract<Lowercased_Graph_Categories, "heatmap"> & Extract<Lowercased_Graph_Classification, "heatmap">
//#endregion

export type Lowercased_Graph_Classification = Lowercase<Capitalized_Graph_Classification>

export type Graph_Groupings = [Capitalized_Graph_Categories_Keyof, Graph_Classification_Union];

export type URL_Params = 
{
    readonly Graph_Classification: Lowercased_Graph_Classification;
    readonly NFT: All_Lowercase_Underscore_NFTs;
};

type Graph_Classification_Dictionary = {Graph_Classification: Graph_Classification_Union}

export type Decosntruct_Graph_Groupings = 
{
    Graph_Group: Capitalized_Graph_Categories_Keyof
} & Graph_Classification_Dictionary

export type Decosntruct_Navlinks = 
{
    children: JSX.Element
} & Graph_Classification_Dictionary

export type Graph_Classification_Parmas = Pick<URL_Params, "Graph_Classification">;