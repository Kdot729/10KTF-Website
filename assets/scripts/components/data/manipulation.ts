import { max, min } from "d3";

export async function Extract_Upper_Bound_of_Data(scatter_data: any, Variable_to_Index_Column: string): Promise<number>
{
  
  let ETH_Array = await Loop_Through_Data(await scatter_data, Variable_to_Index_Column);
  let Upper_Bound = max(ETH_Array);

  console.log(Upper_Bound)
  return Upper_Bound

}

export async function Extract_Lower_Bound_of_Data(scatter_data: any, Variable_to_Index_Column: string): Promise<number>
{

  let ETH_Array = await Loop_Through_Data(await scatter_data, Variable_to_Index_Column);
  let Lower_Bound = min(ETH_Array);

  return Lower_Bound

}

export function Loop_Through_Data(data: Array<any>, Variable_to_Index_Column: string): Promise<any[]> 
{
  return Promise.all
  (
    data.map((Data_Row: any) => 
    {
      return Data_Row[Variable_to_Index_Column];
    })
  );
}