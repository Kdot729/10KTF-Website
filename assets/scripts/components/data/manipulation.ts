import { max, min } from "d3";

export async function Get_Max_Value_from_Data(scatter_data: any): Promise<any>
{

    let ETH_Array = await Testing_Async(await scatter_data)
    console.table(ETH_Array)


}

function Testing_Async(data: Array<any>): Promise<any> 
{
    return Promise.all(
      data.map(async (index: any) => 
      {
        return index["ETH"];
      })
    );
  }