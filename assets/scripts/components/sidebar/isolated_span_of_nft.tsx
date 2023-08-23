import Images_Generator from "./images_generator"
import { useRef, useState } from "react";
import { Get_Isolated_NFT_in_Category } from "../data/custom_hook";

export function Span_of_NFT(): JSX.Element
{
    let Isolated_NFT = Get_Isolated_NFT_in_Category();
    let [Hover_Text_Background_Color, Set_Hover_Text_Background_Color] = useState(false);

    let Background_Color_for_Span = 
    {
        backgroundColor: Hover_Text_Background_Color ? "blue" : "#c9c7c5",
    };

    let Change_Background_Color_of_Span_Element = () => 
    {
        Set_Hover_Text_Background_Color(true);
    };

    let Reset_Background_Color_of_Span_Element = () => 
    {
        Set_Hover_Text_Background_Color(false)
    };

    let { Value_of_ID, Capitalized_and_Spaced_Word} = Modify_NFT_Text_for_CSS_Attributes(Isolated_NFT);
    return  (<>
                <span style={ Background_Color_for_Span } className="position-stockroom-text border-around-text center-text" id={ Value_of_ID } 
                    onMouseEnter={ Change_Background_Color_of_Span_Element } onMouseLeave={ Reset_Background_Color_of_Span_Element }>
                    {Capitalized_and_Spaced_Word}
                </span>
            </>
            );
}

function Modify_NFT_Text_for_CSS_Attributes(NFT: string): Record<string, string>
{
    //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    //Note Remember when indexing "Images_URL" there's a "_". Not a "-"
    let Value_of_Alternate_Text = NFT.replaceAll('_', '-');
    
    let Value_of_ID = `${Value_of_Alternate_Text}-text`;

    let Capitalized_and_Spaced_Word = Capitalize_First_Letter_and_Space_Word(NFT);

    return { Value_of_ID, Capitalized_and_Spaced_Word};
}
function Capitalize_First_Letter_and_Space_Word(word: string): string
{
    //Note The NFT that is passed still has "_". Not "-"
    let Word_is_Spaced = word.replaceAll('_', ' ');
    let Array_of_Word = Word_is_Spaced.split(" ");

    let Capitalized_and_Spaced_Word = Array_of_Word.map((Current_Word: string) => 
                                                        { 
                                                            return Current_Word[0].toUpperCase() + Current_Word.substring(1); 
                                                        })
                                                        .join(" ");

    return Capitalized_and_Spaced_Word;

}