
function Modify_Word_for_Span_Element(word: string): string
{
    let Word_with_Capitalized_First_Letter = word.charAt(0).toUpperCase() + word.slice(1);
    let Last_Character_of_Word = Word_with_Capitalized_First_Letter.charAt(Word_with_Capitalized_First_Letter.length - 1);

    //Note Check if the last character of the text is a number
    if (+Last_Character_of_Word)
    {
        let Index_to_Insert_Space = Word_with_Capitalized_First_Letter.lastIndexOf(Last_Character_of_Word);
        let Word_Before_Space = Word_with_Capitalized_First_Letter.slice(0, Index_to_Insert_Space);
        let Number_After_Space = Word_with_Capitalized_First_Letter.slice(Index_to_Insert_Space);
        let Word_with_Space_Inserted = Word_Before_Space + " " +  Number_After_Space;
        return Word_with_Space_Inserted;
    }

    else
    {
        return Word_with_Capitalized_First_Letter;
    }
}
