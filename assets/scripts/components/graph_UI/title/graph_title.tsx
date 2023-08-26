import { Returning_NFT_From_useParams } from "../../../custom_hooks/custom_hook";

export function Graph_Title(): JSX.Element
{
    let NFT = Returning_NFT_From_useParams();

    let Capitalized_First_Letter_of_NFT = NFT.charAt(0).toUpperCase() + NFT.slice(1);

    return(
        <text className={"graph-title"} x={innerWidth / 2} y={-25}>{ Capitalized_First_Letter_of_NFT }</text>
    )
}
