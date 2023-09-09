import { Get_Specific_NFT_in_Category } from "../../../custom_hooks/nft_context";
import { Single_NFT_in_Category } from "../../../type_annotations/nft";
import { Single_NFT_in_Category_Underscore_Delimiter, Single_NFT_in_Category_Space_Delimiter } from "../../../type_annotations/nft";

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

function Modify_NFT_Text_for_CSS_Attributes(NFT: Single_NFT_in_Category_Underscore_Delimiter): Record<string, string>
{
    //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    //Note Remember when indexing "Images_URL" there's a "_". Not a "-"
    let Value_of_Alternate_Text = NFT.replaceAll('_', '-');
    
    let Value_of_ID = `${Value_of_Alternate_Text}-text`;

    let Capitalized_and_Spaced_Word = Capitalize_First_Letter_and_Space_Word(NFT);

    return { Value_of_ID, Capitalized_and_Spaced_Word};
}
function Capitalize_First_Letter_and_Space_Word(word: Single_NFT_in_Category_Underscore_Delimiter): string
{
    //Note The NFT that is passed still has "_". Not "-"
    let Word_is_Spaced = word.replaceAll('_', ' ') as Single_NFT_in_Category_Space_Delimiter;
    let Array_of_Word = Word_is_Spaced.split(" ");

    let Capitalized_and_Spaced_Word = Array_of_Word.map((Current_Word: string) => 
                                                        { 
                                                            return Current_Word[0].toUpperCase() + Current_Word.substring(1); 
                                                        })
                                                        .join(" ");

    return Capitalized_and_Spaced_Word;

}