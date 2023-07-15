export async function Load_Data(NFT: string): Promise<any>
{
let graph = "basic";

const res = await fetch(`http://localhost:8000/data/${graph}/${NFT}`);
const todoList = await res.json();

console.table(todoList)  
}