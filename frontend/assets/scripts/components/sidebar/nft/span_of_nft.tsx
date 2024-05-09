import { Get_Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { Underscore_Lowercase_NFT, Space_Capitalized_Individual_NFT, HTML_NFT_Span_ID, All_Lowercase_Dash_NFTs } from "../../../type_aliases/nft";

export function Span_of_NFT(): JSX.Element
{
    const Specific_NFT = Get_Specific_NFT_in_Category();

    const { Value_of_ID, Capitalized_and_Spaced_Word} = Modify_NFT_Text_for_CSS_Attributes(Specific_NFT);

    return  (
                <span className="position-stockroom-text border-around-text center-text" id={ Value_of_ID }>
                    {Capitalized_and_Spaced_Word}
                </span>
            );
}

function Modify_NFT_Text_for_CSS_Attributes(NFT: Underscore_Lowercase_NFT): {Value_of_ID: HTML_NFT_Span_ID, Capitalized_and_Spaced_Word: Space_Capitalized_Individual_NFT}
{
    //Note Want "id" attribute to have a "-" to be consistent with syntax in html
    const Value_of_Alternate_Text: All_Lowercase_Dash_NFTs = NFT.replaceAll('_', '-');
    
    const Value_of_ID: HTML_NFT_Span_ID = `${Value_of_Alternate_Text}-text`

    const Capitalized_and_Spaced_Word = Capitalize_First_Letter_and_Space_Word(NFT);

    return {Value_of_ID, Capitalized_and_Spaced_Word};
}

function Capitalize_First_Letter_and_Space_Word(word: Underscore_Lowercase_NFT): Space_Capitalized_Individual_NFT
{
    //Note The NFT that is passed still has "_". Not "-"
    const Word_is_Spaced = word.replaceAll('_', ' ') as Space_Capitalized_Individual_NFT;
    const Array_of_Word = Word_is_Spaced.split(" ");

    const Capitalized_and_Spaced_Word = Array_of_Word.map((Current_Word: string) => 
                                                        { 
                                                            return Current_Word[0].toUpperCase() + Current_Word.substring(1); 
                                                        })
                                                        .join(" ") as Space_Capitalized_Individual_NFT;

    return Capitalized_and_Spaced_Word;

}