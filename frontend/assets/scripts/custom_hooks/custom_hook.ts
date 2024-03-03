import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"
import { Retrieve_Data_from_Django_Rest_API } from "../data/data_functions";
import { All_Categories_Underscore_Delimiter, Single_NFT_in_Category } from "../type_annotations/nft";
import { Graph_Classification_Annotation } from "../type_annotations/graph/graph";


type URL_Params = 
{
    readonly Graph_Classification: Graph_Classification_Annotation;
    readonly NFT: All_Categories_Underscore_Delimiter;
};

export function useFetch_Data()
{
    let [Data_Used_to_Build_Graph, Set_Data_Used_to_Build_Graph] = useState([]);

    let { Graph_Classification, NFT } = useParams<keyof URL_Params>() as unknown as URL_Params;

    useEffect(() => 
    {
    let Async_Function_to_Retrieve_Data = 
    async () => 
    {
        let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Graph_Classification, NFT);
        Set_Data_Used_to_Build_Graph(await Data_Used_to_Build_Graph);
    };
    Async_Function_to_Retrieve_Data();
    }, []);

    return [Data_Used_to_Build_Graph];
};

export type Index_Dictionary = "Data to Create Coordinates" | "Ordinal Domain" | "Skip Key" | `${"X" | "Y"} Axis`;

export function useFetch_Array_of_Values(Index_Dictionary: Index_Dictionary)
{
    let [Array_of_Values, Set_Array_of_Values] = useState([]);
    let { Graph_Classification, NFT } = useParams<keyof URL_Params>() as unknown as URL_Params;

    useEffect(() => 
    {
        let Async_Function_to_Retrieve_Array_of_Values = 
        async () => 
        {
        let Data_Used_to_Build_Graph = await Retrieve_Data_from_Django_Rest_API(Graph_Classification, NFT);
        
        Set_Array_of_Values(await Data_Used_to_Build_Graph[Index_Dictionary])

        };
        Async_Function_to_Retrieve_Array_of_Values();
    }, []);

    return [Array_of_Values];
};


export function Returning_NFT_From_useParams(): Single_NFT_in_Category<"_">
{
    let { NFT } = useParams();
    return NFT as Single_NFT_in_Category<"_">;
};

export function Returning_Graph_Classification_From_useParams(): Graph_Classification_Annotation
{
    let { Graph_Classification } = useParams();
    return Graph_Classification as Graph_Classification_Annotation;
};

