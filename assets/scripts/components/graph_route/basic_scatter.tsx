import { useParams } from "react-router-dom"

export function Basic_Scatter() 
{
  let { NFT } = useParams()
  console.log("sdfsdsfs")
  return (<h1>Book { NFT }</h1>)
}