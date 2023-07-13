import { useParams } from "react-router-dom"

export function Monthly_Volume_Bar_Component(props: any) 
{
  let { Bar_Type, NFT } = useParams()
  console.log(Bar_Type, NFT)
  return (<></>)

}