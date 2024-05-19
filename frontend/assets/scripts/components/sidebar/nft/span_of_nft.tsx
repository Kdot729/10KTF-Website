import { Specific_NFT_Context } from "../../../hooks/context/context";
import { All_Capitalized_Space_NFTs, HTML_NFT_Span_ID, All_Lowercase_Dash_NFTs, All_Lowercase_Space_NFTs } from "../../../type_aliases/nft";

export function Span_of_NFT(): JSX.Element
{
    const ID_Attribute = Create_ID_Attribute()
    const Capitalized_and_Spaced_NFT = Capitalize_First_Letter_and_Space_NFT()
    return  (
                <span className="position-stockroom-text border-around-text center-text" id={ID_Attribute}>
                    {Capitalized_and_Spaced_NFT}
                </span>
            );
}

function Create_ID_Attribute(): HTML_NFT_Span_ID
{
    //Note Want "id" attribute to have a "-" to be consistent with syntax in html
    const Value_of_Alternate_Text = Specific_NFT_Context().replaceAll('_', '-') as All_Lowercase_Dash_NFTs
    
    return `${Value_of_Alternate_Text}-text`
}

function Capitalize_First_Letter_and_Space_NFT(): All_Capitalized_Space_NFTs
{
    const Spaced_NFT = Specific_NFT_Context().replaceAll('_', ' ') as All_Lowercase_Space_NFTs
    
    const Spaced_NFT_Array = Spaced_NFT.split(" ");

    return Spaced_NFT_Array.map((Current_Word: string) => 
                                { 
                                    return Current_Word[0].toUpperCase() + Current_Word.substring(1); 
                                }).join(" ") as All_Capitalized_Space_NFTs;
}