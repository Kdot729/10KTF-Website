import { max, min } from "d3";
import { Returning_Graph_Type_From_useParams } from "../custom_hooks/custom_hook";

export async function Retrieve_Data_from_Django_Rest_API(Type: string, NFT: string): Promise<any>
{
    let response = await fetch(`http://localhost:8000/data/${Type}/${NFT}`);   

    return await response.json();
}

export async function Extract_Upper_Bound_from_Data(scatter_data: any, Variable_to_Index_Column: string): Promise<number>
{
  
  let ETH_Array = await Loop_Through_Data(await scatter_data, Variable_to_Index_Column);
  

  return max(ETH_Array);

}

export async function Extract_Lower_Bound_of_Data(scatter_data: any, Variable_to_Index_Column: string): Promise<number>
{

  let ETH_Array = await Loop_Through_Data(await scatter_data, Variable_to_Index_Column);
  let Lower_Bound = min(ETH_Array);

  return Lower_Bound

}

export function Loop_Through_Data(data: Array<any>, Variable_to_Index_Column: string)
{
  let Testing = []
  for (const key in data){
    // console.log(key);
    for (const inner in data[key]){
      //TODO Do I append the Cumulative ETH to an array and then get the min/max
      console.log(`Cumulative ETH ${JSON.stringify(data[key][inner]["Cumulative ETH"], null, 1)}`);
      // console.log(`${inner}`);
      // for (const inner2 in data[key][inner]){
        // console.log(`${JSON.stringify(data[key][inner]["Cumulative ETH"], null, 1)}`);
        // console.log(`${JSON.stringify(data[key][inner], null, 1)}`);
        
      // }
    }
  }

  // const value = Object.fromEntries(Object.entries(el).map(([k, v]) => [k, Object.values(v)[0]]))

  // let promises = Object.values(data)
  // let Promise2 = Object.values(promises)
  // console.log(Promise.all(value))
  // return Promise.all(value)
  // (

    // data.map((Data_Row: any) => 
    // {
    //   return Data_Row[Variable_to_Index_Column];
    // })
  // );
}

export function Determine_if_Data_Needs_to_be_Sliced(Array_of_Values: any): any
{
    let Length_of_Data = Array_of_Values.length;

    //Note More than 50 and the graph will like very clutter, so that's why we're slicing when there's more than 50 bars
    if (Length_of_Data > 50)
    {
      return Array_of_Values.slice(0, 50)
    }
    else
    {
      return Array_of_Values
    }
};