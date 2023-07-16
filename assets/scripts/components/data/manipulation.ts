import { max, min } from "d3";

export async function Extract_Upper_Bound_of_Data(scatter_data: any): Promise<number>
{
  
  let ETH_Array = await Loop_Through_Data(await scatter_data);
  let Upper_Bound = max(ETH_Array);

  console.log(Upper_Bound)
  return Upper_Bound

}

export async function Extract_Lower_Bound_of_Data(scatter_data: any): Promise<number>
{

  let ETH_Array = await Loop_Through_Data(await scatter_data);
  let Lower_Bound = min(ETH_Array);

  return Lower_Bound

}

function Loop_Through_Data(data: Array<any>): Promise<any[]> 
{
  return Promise.all
  (
    data.map((Data_Row: any) => 
    {
      return Data_Row["ETH"];
    })
  );
}