
import { useSelector } from 'react-redux';
import Vertical_Sidebar from "./vertical_sidebar";
import Stockroom_Header from "./stockroom_header";

export default function Parent_of_Grid(properties: any)
{

    let Word_for_Span = Modify_Word_for_Span_Element(properties.grid_type)
 

    let Class_Name = useSelector((state: any): string => 
                                {
                                    // console.log(state)
                                    return state.Change_All_Sidebar_Classes.Class_Name
                                })

    let ClassName_of_Grid = `${Class_Name}-${properties.grid_type}-grid`

    let Image_for_Vertical_Sidebar = Get_Item_to_Be_Used_In_Vertical_Sidebar(properties.items_in_category);

    let Stockroom_Section = <>
                                <Vertical_Sidebar img_to_be_used={Image_for_Vertical_Sidebar} word_for_span={Word_for_Span} />
                                <Stockroom_Header items_in_category={properties.items_in_category} />
                            </>;
   

    //Note If "grid_type is "arrow". Render properties.children which is whatever is in arrow.tsx. Else, render Stockroom_Section componenet
    let Conditional_Rendering = properties.grid_type == "arrow" ? properties.children : Stockroom_Section;

    return (
            <div id={properties.grid_type} className={ClassName_of_Grid}>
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

function Get_Item_to_Be_Used_In_Vertical_Sidebar(items_in_category: string[] | string): string
{
    if (Array.isArray(items_in_category))
        {
            return items_in_category.slice(-1)[0]
        }
    else if (!Array.isArray(items_in_category))
        {
            return items_in_category
        }
}