import { max, min } from "d3";

export async function Get_Max_Value_from_Data(scatter_data: any): Promise<any>
{

    let ETH_Array = await Testing_Async(await scatter_data);
    let Max_Value = max(ETH_Array);
    console.table(Max_Value)


}

function Testing_Async(data: Array<any>): Promise<number[]> 
{
    return Promise.all(
      data.map(async (Data_Row: any) => 
      {
        return Data_Row["ETH"];
      })
    );
  }