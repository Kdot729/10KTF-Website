
import { useSelector } from 'react-redux';
import Vertical_Part from "./vertical_part";
import Stockroom_Header from "./stockroom_header";

export default function Parent_of_Grid(properties: any)
{

    let Word_for_Span = Modify_Word_for_Span_Element(properties.grid_type)
 

    let Class_Name = useSelector(
        (state: any): any => 
        {
            return state.Change_All_Sidebar_Classes.Class_Name
        })

    let Implemented_Class_Name = `${Class_Name}-${properties.grid_type}-grid`

    //TODO "Last_Stockroom_Item" and "Stockroom_Grid" is giving error. Probably because of "arrow" because it doesn't use "Stockroom_Grid"
    let Last_Stockroom_Item = Get_Last_Element_of_Array(properties.stockroom_items);

    
   


    //Note If "grid_type is "arrow". Render properties.children which is whatever is in arrow.tsx. Else render Stockroom_Grid componenet
    let Conditional_Rendering = properties.grid_type == "arrow" ? properties.children : <>
                                                                                            <Vertical_Part stockroom_item={Last_Stockroom_Item} word_for_span={Word_for_Span} />
                                                                                            <Stockroom_Header stockroom_items={properties.stockroom_items} />
                                                                                        </>;
    return (
            <div id={properties.grid_type} className={Implemented_Class_Name}>
            {Conditional_Rendering} 
            </div>
        )
}

function Modify_Word_for_Span_Element(word: string): string
{
    let Word_with_Capitalized_First_Letter = word.charAt(0).toUpperCase() + word.slice(1)
    let Last_Character_of_Word = Word_with_Capitalized_First_Letter.charAt(Word_with_Capitalized_First_Letter.length - 1);

    //Note Check if the last character of the text is a number
    if (+Last_Character_of_Word)
    {
        let Index_to_Insert_Space = Word_with_Capitalized_First_Letter.lastIndexOf(Last_Character_of_Word)
        let Word_Before_Space = Word_with_Capitalized_First_Letter.slice(0, Index_to_Insert_Space)
        let Number_After_Space = Word_with_Capitalized_First_Letter.slice(Index_to_Insert_Space)
        let Word_with_Space_Inserted = Word_Before_Space + " " +  Number_After_Space
        return Word_with_Space_Inserted
    }

    else
    {
        return Word_with_Capitalized_First_Letter
    }
}

function Get_Last_Element_of_Array(Elements: string[] | string): string
{
    if (Array.isArray(Elements))
        {
            return Elements.slice(-1)[0]
        }
    else if (!Array.isArray(Elements))
        {
            return Elements
        }
}