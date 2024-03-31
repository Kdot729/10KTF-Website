import { Possible_Stacked_Bar_Dictionary_Keys } from "./bar";

export type Graph_Classification_Alias = "basic" | "volume" | "transactions" | "heatmap";

export type Capitalized_Graph_Classification_Alias = Capitalize<Graph_Classification_Alias>

type Graph_Category = "scatter" | "bar" | "heatmap";

export type Capitalized_Graph_Category = Capitalize<Graph_Category>;

export type Graph_Groupings = [Capitalized_Graph_Category, Graph_Classification_Alias[]];

export type Axis_Key_Alias = Extract<Possible_Stacked_Bar_Dictionary_Keys, "Month Year" | "Address" | "Total Transactions"> | "ETH" | "Day of Week Name";

export type Translate_Alias = `translate(${number}, ${number})`;