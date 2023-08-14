import Images_Generator from "./images_generator"
import { useEffect, useState } from "react";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
export default function Vertical_Sidebar(properties: any): JSX.Element
{

    let { NFTs_in_category } = properties
    let Images_URL = Images_Generator();

    //TODO Need to look at the actual. If images change every X seconds, we can get rid of the arrow button.
    let [Current_Index, Set_Current_Index] = useState(0);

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
    

    let Width_of_Grid = Selector_for_ClassName_for_Width_of_Sidebar();
    let ClassName_of_Grid = `${Width_of_Grid}-stockroom`;

    let Current_NFT_in_Rotation = NFTs_in_category[Current_Index]
    let Rendered_Image = Images_URL[Current_NFT_in_Rotation];
    return(
            <div className={ ClassName_of_Grid }>    
                <img src={ Rendered_Image } className="stockroom-images" alt={ Current_NFT_in_Rotation } />
                <span className="stockroom-text">{ properties.word_for_span }</span>
            </div>
        );
}