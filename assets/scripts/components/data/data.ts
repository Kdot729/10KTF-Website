export async function Retrieve_Data_from_Django_Rest_API(NFT: string): Promise<any>
{
let graph = "basic";

let response = await fetch(`http://localhost:8000/data/${graph}/${NFT}`);   

let data = await response.json();

console.log(data[0])
return data
}

