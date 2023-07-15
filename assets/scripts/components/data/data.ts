export async function Load_Data(): Promise<any>
{
let graph = "basic";
let NFT = "thimble"
const res = await fetch(`http://localhost:8000/data/${graph}/${NFT}`);
const todoList = await res.json();

console.table(todoList)  
}