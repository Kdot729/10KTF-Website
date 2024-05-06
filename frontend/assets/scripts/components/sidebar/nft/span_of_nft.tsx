import { Get_Specific_NFT_in_Category } from "../../../hooks/context/nft";
import { Underscore_Lowercase_NFT, Space_Capitalized_Individual_NFT, Value_ID_Alias } from "../../../type_aliases/nft";

export function Span_of_NFT(): JSX.Element
{
    let Specific_NFT = Get_Specific_NFT_in_Category();

    let { Value_of_ID, Capitalized_and_Spaced_Word} = Modify_NFT_Text_for_CSS_Attributes(Specific_NFT);

    return  (
                <span className="position-stockroom-text border-around-text center-text" id={ Value_of_ID }>
                    {Capitalized_and_Spaced_Word}
                </span>
            );
}

function Modify_NFT_Text_for_CSS_Attributes(NFT: Underscore_Lowercase_NFT): {Value_of_ID: Value_ID_Alias, Capitalized_and_Spaced_Word: Space_Capitalized_Individual_NFT}
{
    //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    //Note Remember when indexing "Images_URL" there's a "_". Not a "-"
    let Value_of_Alternate_Text = NFT.replaceAll('_', '-');
    
    let Value_of_ID = `${Value_of_Alternate_Text}-text` as Value_ID_Alias

    let Capitalized_and_Spaced_Word = Capitalize_First_Letter_and_Space_Word(NFT);

    return { Value_of_ID, Capitalized_and_Spaced_Word};
}

function Capitalize_First_Letter_and_Space_Word(word: Underscore_Lowercase_NFT): Space_Capitalized_Individual_NFT
{
    //Note The NFT that is passed still has "_". Not "-"
    let Word_is_Spaced = word.replaceAll('_', ' ') as Space_Capitalized_Individual_NFT;
    let Array_of_Word = Word_is_Spaced.split(" ");

    let Capitalized_and_Spaced_Word = Array_of_Word.map((Current_Word: string) => 
                                                        { 
                                                            return Current_Word[0].toUpperCase() + Current_Word.substring(1); 
                                                        })
                                                        .join(" ") as Space_Capitalized_Individual_NFT;

    return Capitalized_and_Spaced_Word;

}