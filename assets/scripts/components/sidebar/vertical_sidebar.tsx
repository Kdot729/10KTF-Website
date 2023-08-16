import Images_Generator from "./images_generator"
import { useEffect, useState } from "react";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import Stockroom_Header from "./stockroom_header";
export default function Vertical_Sidebar(properties: any): JSX.Element
{

    let { NFTs_in_category } = properties
    let Images_URL = Images_Generator();

    //TODO Need to look at the actual. If images change every X seconds, we can get rid of the arrow button.
    let [Current_Index, Set_Current_Index] = useState(0);

    let [Display_for_Category_Text, Set_Display_for_Category_Text] = useState({display: 'none'});

    useEffect(() => 
    {
      let Timer_Until_Image_Changes = setInterval(() => 
      {
        let Length_of_Array = NFTs_in_category.length - 1;

        let Conditional_Statement = (Previous_Index: number): number => (Previous_Index == Length_of_Array ? 0 : Previous_Index + 1);
        Set_Current_Index(Conditional_Statement);

      }, 10000);
      return () => 
      {
        //Note Cleans up the timer
        clearInterval(Timer_Until_Image_Changes);
      };

    }, []);
    

    let style = {
      postion: "relative",
      display: "grid",
      gridColumn: `1 / span 3`,
      gridAutoRows: "50px",
      gridTemplateColumns: "50px repeat(3, 150px)"
  }




    let Div_with_Image_and_Text =  {
      display: "grid",
      gridColumn: `1 / span 1`,
      gridTemplateRows: "repeat(2, 50px)",
      gridTemplateColumns: "50px",
      overflow: "visible"
  }

    let Text_Under_Image_Style = 
    {
      gridColumn: "1 / span 1",
      gridTemplateColumns: "100px",
      zIndex: "2"
    }

    //Note Deconstructing both dictionaries into one
    let Combined_Dictionary_for_Div = {... Text_Under_Image_Style, ... Display_for_Category_Text}

    let Current_NFT_in_Rotation = NFTs_in_category[Current_Index]
    let Rendered_Image = Images_URL[Current_NFT_in_Rotation];
    return(
            <div style={Div_with_Image_and_Text}>  
                <img src={ Rendered_Image } className="stockroom-images" alt={ Current_NFT_in_Rotation } onMouseEnter={() => {
                     Set_Display_for_Category_Text({display: 'grid'});
                 }}
                 onMouseLeave={() => {
                     Set_Display_for_Category_Text({display: 'none'})
                 }}/>
                 {/* The div above has has a z index of 1 */}
                <div style={ Combined_Dictionary_for_Div }>
                  {/*CSS Look up @Category-Span to see which CSS class is affecting this span */}
                  <span>{ properties.word_for_span }</span>
                  </div>
                {/* <Stockroom_Header NFTs_in_category={properties.NFTs_in_category} /> */}
            </div>
        );
}