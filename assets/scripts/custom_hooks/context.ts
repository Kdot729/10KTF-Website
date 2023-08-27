import { useContext, createContext, Context } from "react";

export let Graph_Info = createContext(undefined);

export function Get_Graph_Context() 
{
  return useContext(Graph_Info);

  // if (Info === undefined) {
  //   throw new Error('Error');
  // }
};

interface Interface_Graph_Testing
{
  Scatter: Array<"Basic">;
  Bar: Array<"Volume" | "Transactions">;
  Heatmap: Array<"Heatmap">;
};

export let Graph_Categories: Context<Interface_Graph_Testing> = createContext(
{
  "Scatter": ["Basic"],
  "Bar": ["Volume", "Transactions"],
  "Heatmap": ["Heatmap"]
});

export function Get_Graph_Categories(): Interface_Graph_Testing
{
  return useContext(Graph_Categories);
};

export let List_of_NFTs = createContext([]);

export function Get_NFTs_in_Category(): string[] 
{
  return useContext(List_of_NFTs);
};

export let Specific_NFT_in_Category = createContext(undefined);

export function Get_Specific_NFT_in_Category(): string
{
  return useContext(Specific_NFT_in_Category);
};