import { useParams } from "react-router-dom"

export function Graph_Title(): JSX.Element
{
    let { Type, NFT } = useParams();
    console.log(NFT)
    return(
        <text className={"graph-title"} x={innerWidth / 2} y={-25}>{ NFT }</text>
    )
}
