import { useParams } from "react-router-dom"

export function Graph_Component() 
{
  let { NFT } = useParams()
  console.log("graph", )
  return (<>
  <svg></svg>
  </>)

}