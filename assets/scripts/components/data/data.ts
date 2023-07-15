export async function Load_Data(NFT: string): Promise<any>
{
let graph = "basic";

let response = await fetch(`http://localhost:8000/data/${graph}/${NFT}`);
let data = await response.json();

// console.table(data["Data"])
return data["Data"]
}