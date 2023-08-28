//TODO Cleaned this file up by move parts to its own file
import { useContext, createContext, Context } from "react";

// export let Graph_Info = createContext(undefined);

// export function Get_Graph_Context() 
// {
//   return useContext(Graph_Info);
// };

// type Scatter_Specific = "Basic";
// type Bar_Specific = "Volume" | "Transactions";
// type Heatmap_Specific = "Heatmap";
// interface Interface_Graph_Categories
// {
//   Scatter: Scatter_Specific[];
//   Bar: Bar_Specific[];
//   Heatmap: Heatmap_Specific[];
// };

// export let Graph_Categories: Context<Interface_Graph_Categories> = createContext(
// {
//   "Scatter": ["Basic"],
//   "Bar": ["Volume", "Transactions"],
//   "Heatmap": ["Heatmap"]
// });

// export function Get_Graph_Categories(): Interface_Graph_Categories
// {
//   return useContext(Graph_Categories);
// };

export let List_of_NFTs = createContext([]);

type Tools = 'thimble' | 'scissor'| 'tape';
type Collection_1 = 'daypack' | 'high_tops';
type Collectioin_2 = 'socks' | 'snapback' | 'five_panel' | 'comfy_hoodie' | 'cat_ear_hoodie';
type Collectioin_3 = 'combat_helmet' | 'kevlar_vest' | 'pilot_helmet' | 'sock_full_of_doorknobs' | 'fomo_sword' | 'flamethrower' | 'combat_boots';
type Misc = 'g_tag'
type All_Categories = Tools[] | Collection_1[] | Collectioin_2[] | Collectioin_3[] | Misc[]

export function Get_NFTs_in_Category(): All_Categories 
{
  return useContext(List_of_NFTs);
};

type Single_NFT_in_Category = Tools | Collection_1 | Collectioin_2 | Collectioin_3 | Misc
export let Specific_NFT_in_Category = createContext(undefined);

export function Get_Specific_NFT_in_Category(): Single_NFT_in_Category
{
  return useContext(Specific_NFT_in_Category);
};