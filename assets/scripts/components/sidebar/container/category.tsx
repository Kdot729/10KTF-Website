import Vertical_Sidebar from "../vertical_sidebar";
import Stockroom_Header from "../stockroom_header";
import { Selector_for_ClassName_for_Width_of_Sidebar } from '../../redux/selector';
import { useEffect, useState } from "react";

export default function Category_Container(properties: any): JSX.Element
{

    //TODO The hover text might be a bad idea because of how the grid works. When you move down the the image, the text is still visible because it's apart of the grid.
    // const [hover, setHover] = useState(false);
    // const onHover = () => {
    //   setHover(true);
    // };
  
    // const onLeave = () => {
    //   setHover(false);
    // };

    let Word_for_Span = Modify_Word_for_Span_Element(properties.category_of_grid);
 
    let Width_of_Grid = Selector_for_ClassName_for_Width_of_Sidebar();
    let ClassName_of_Grid = `${Width_of_Grid}-${properties.category_of_grid}-grid`;

    let Image_for_Vertical_Sidebar = Get_NFT_to_Be_Used_In_Vertical_Sidebar(properties.NFTs_in_category);

    let Stockroom_Section = <>
                                <Vertical_Sidebar img_to_be_used={Image_for_Vertical_Sidebar} word_for_span={Word_for_Span} NFTs_in_category={properties.NFTs_in_category}/>
                                <Stockroom_Header NFTs_in_category={properties.NFTs_in_category} />
                            </>;
   

    
    // let Hovered_Text = <div className={"testing"}>{properties.category_of_grid}</div>
    //Note If "category_of_grid is "arrow". Render properties.children which is whatever is in arrow.tsx. Else, render Stockroom_Section componenet
    let Conditional_Rendering = properties.category_of_grid == "arrow" ? properties.children : Stockroom_Section;

    // onMouseEnter={onHover} onMouseLeave={onLeave}
    return (

            <div id={properties.category_of_grid} className={ClassName_of_Grid}>
                {Conditional_Rendering} 
                {/* {hover ? Hovered_Text : null} */}
            </div>
        );
}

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

function Get_NFT_to_Be_Used_In_Vertical_Sidebar(NFTs_in_category: string[] | string): string
{
    if (Array.isArray(NFTs_in_category))
        {
            return NFTs_in_category.slice(-1)[0];
        }
    else if (!Array.isArray(NFTs_in_category))
        {
            return NFTs_in_category;
        }
}