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
type Scatter_Literal = Extract<Lowercased_Graph_Categories, "scatter">
type Basic_Literal = Extract<Lowercased_Graph_Classification, "basic">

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

type Map_Graph_URLs<Graph_Category extends Lowercased_Graph_Categories, Graph_Classification extends Lowercased_Graph_Classification> = `graph/${Graph_Category}/${Graph_Classification}/${All_Lowercase_Underscore_NFTs}`

//#region URLs
type Scatter_URLs = Map_Graph_URLs<Scatter_Literal, Basic_Literal>

type Transaction_URLs = Map_Graph_URLs<Bar_Literal, Transactions_Literal>
type Volume_URLs = Map_Graph_URLs<Bar_Literal, Volume_Literal>
type Bar_URLs = Transaction_URLs | Volume_URLs

type Heatmap_URLs = Map_Graph_URLs<Heatmap_Literal, Heatmap_Literal>

export type Graph_URLs = Scatter_URLs | Bar_URLs | Heatmap_URLs
//#endregion

export type Graph_Grouping_ID_Attribute = `${All_Lowercase_Underscore_NFTs}-${Lowercased_Graph_Classification}`