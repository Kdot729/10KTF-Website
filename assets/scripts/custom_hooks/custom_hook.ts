import { useState, useEffect, useContext, createContext } from "react";
import { useParams } from "react-router-dom"
import { Extract_Upper_Bound_from_Data, Retrieve_Data_from_Django_Rest_API } from "../components/data/data_functions";
import { Loop_Through_Data } from "../components/data/data_functions";

export function useFetch_Data()
{
  let [Data_Used_to_Build_Graph, Set_Data_Used_to_Build_Graph] = useState([]);

  let { Type, NFT } = useParams()

  useEffect(() => 
  {
    let Async_Function_to_Retrieve_Data = 
    async () => 
    {
      let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Type, NFT);
      Set_Data_Used_to_Build_Graph(await Data_Used_to_Build_Graph);
    };
    Async_Function_to_Retrieve_Data();
  }, []);

  return [Data_Used_to_Build_Graph];
};


export function useFetch_Upper_Bound(String_to_Index: string)
{
  let [Upper_Bound, Set_Upper_Bound] = useState(null);
  let { Type, NFT } = useParams()

  useEffect(() => 
  {
    let Async_Function_to_Retrieve_Upper_Bound = 
    async () => 
    {
      let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Type, NFT);
      Set_Upper_Bound(await Extract_Upper_Bound_from_Data(await Data_Used_to_Build_Graph, String_to_Index));
    };
    Async_Function_to_Retrieve_Upper_Bound();
  }, []);

  return [Upper_Bound]
}

export function useFetch_Array_of_Values(String_to_Index: string)
{
  let [Array_of_Values, Set_Array_of_Values] = useState([]);
  let { Type, NFT } = useParams()

  useEffect(() => 
  {
    let Async_Function_to_Retrieve_Array_of_Values = 
    async () => 
    {
      let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Type, NFT);
      Set_Array_of_Values(await Loop_Through_Data(Data_Used_to_Build_Graph, String_to_Index))

    };
    Async_Function_to_Retrieve_Array_of_Values();
  }, []);

  return [Array_of_Values]
}

export let Graph_Info = createContext(undefined);

export function Get_Graph_Context() 
{
  return useContext(Graph_Info);

  // if (Info === undefined) {
  //   throw new Error('Error');
  // }
}

export let Graph_Categories = createContext({
                                              "Scatter": ["Basic"],
                                              "Bar": ["Volume", "Transactions"],
                                              "Heatmap": ["Heatmap"]
                                            });

//TODO Create inteface for the return statement                                            
export function Get_Graph_Categories(): Record<string, string[]>
{
  return useContext(Graph_Categories);
}

export let List_of_NFTs = createContext([]);

export function Get_NFTs_in_Category(): string[] 
{
  return useContext(List_of_NFTs);
}

export let Specific_NFT_in_Category = createContext(undefined);

export function Get_Specific_NFT_in_Category(): string
{
  return useContext(Specific_NFT_in_Category);
}

export function Returning_NFT_From_useParams(): string
{
  let { Type, NFT } = useParams();
  return NFT;
}

export function Returning_Graph_Type_From_useParams(): string
{
  let { Type, NFT } = useParams();
  return Type;
}


export let useGrid = (initialState=false): any => {
  let [state, setState] = useState(initialState);

  let handleTrue = () => setState(true);
  let handleFalse = () => setState(false);
  let handleToggle = () => setState(!state);

  return [
    state,
    {
      Display_Grid: handleTrue,
      Hide_Grid: handleFalse,
      setToggle: handleToggle,
    },
  ];
};

export let useBackground_Color = (New_Background_Color="#2B75FF"): any => 
{
  let [Hover_Text_Background_Color, Set_Hover_Text_Background_Color] = useState({backgroundColor: "#c9c7c5"});

  let Change_Background_Color_of_Span_Element = () => Set_Hover_Text_Background_Color( {backgroundColor: New_Background_Color} );
  let Reset_Background_Color_of_Span_Element = () => Set_Hover_Text_Background_Color( {backgroundColor: "#c9c7c5"} );

  return [
    Hover_Text_Background_Color,
    {
      Change_Color: Change_Background_Color_of_Span_Element,
      Reset_Color: Reset_Background_Color_of_Span_Element,
    },
  ];
};
