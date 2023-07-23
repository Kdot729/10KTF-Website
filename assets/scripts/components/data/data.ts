export async function Retrieve_Data_from_Django_Rest_API(Type: string, NFT: string): Promise<any>
{
// let graph = "basic";

console.log(Type)
let response = await fetch(`http://localhost:8000/data/${Type}/${NFT}`);   

let data = await response.json();

return data
}

