import { useParams } from "react-router-dom"

export function Graph_Title(): JSX.Element
{
    let { Type, NFT } = useParams();

    let Capitalized_First_Letter_of_NFT = NFT.charAt(0).toUpperCase() + NFT.slice(1);

    return(
        <text className={"graph-title"} x={innerWidth / 2} y={-25}>{ Capitalized_First_Letter_of_NFT }</text>
    )
}
