import { Undefined_Context, Use_Context } from "../../../hooks/context/context";
import { All_Lowercase_Underscore_NFTs, All_Capitalized_Space_NFTs, HTML_NFT_Span_ID, All_Lowercase_Dash_NFTs, All_Lowercase_Space_NFTs } from "../../../type_aliases/nft";
import { Undefined_Context_Alias } from "../../../type_aliases/context";

export function Span_of_NFT(): JSX.Element
{
    const Specific_NFT = Use_Context<Undefined_Context_Alias, All_Lowercase_Underscore_NFTs>(Undefined_Context)

    const { Value_of_ID, Capitalized_and_Spaced_Word} = Modify_NFT_Text_for_CSS_Attributes(Specific_NFT);

    return  (
                <span className="position-stockroom-text border-around-text center-text" id={ Value_of_ID }>
                    {Capitalized_and_Spaced_Word}
                </span>
            );
}

function Modify_NFT_Text_for_CSS_Attributes(NFT: All_Lowercase_Underscore_NFTs): {Value_of_ID: HTML_NFT_Span_ID, Capitalized_and_Spaced_Word: All_Capitalized_Space_NFTs}
{
    //Note Want "id" attribute to have a "-" to be consistent with syntax in html
    const Value_of_Alternate_Text = NFT.replaceAll('_', '-') as All_Lowercase_Dash_NFTs
    
    const Value_of_ID: HTML_NFT_Span_ID = `${Value_of_Alternate_Text}-text`

    const Capitalized_and_Spaced_Word = Capitalize_First_Letter_and_Space_Word(NFT);

    return {Value_of_ID, Capitalized_and_Spaced_Word};
}

function Capitalize_First_Letter_and_Space_Word(word: All_Lowercase_Underscore_NFTs): All_Capitalized_Space_NFTs
{
    const Word_is_Spaced = word.replaceAll('_', ' ') as All_Lowercase_Space_NFTs
    
    const Array_of_Word = Word_is_Spaced.split(" ");

    const Capitalized_and_Spaced_Word = Array_of_Word.map((Current_Word: string) => 
                                                        { 
                                                            return Current_Word[0].toUpperCase() + Current_Word.substring(1); 
                                                        })
                                                        .join(" ") as All_Capitalized_Space_NFTs;
    return Capitalized_and_Spaced_Word;
}