export async function Retrieve_Data_from_Django_Rest_API(Type: string, NFT: string): Promise<any>
{
    let response = await fetch(`http://localhost:8000/data/${Type}/${NFT}`);   

    return await response.json();
}

