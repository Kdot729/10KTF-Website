import Images_Generator from "./images_generator"
import { useEffect, useState } from "react";

export default function Vertical_Sidebar(properties: any): JSX.Element
{
    let Images_URL = Images_Generator();

    //TODO Need to look at the actual. If images change every X seconds, we can get rid of the arrow button.
    const [index, setIndex] = useState(0);

    useEffect(() => 
    {
      let timer = setInterval(() => 
      {
        console.log(setIndex(prevIndex => (index == properties.NFTs_in_category.length - 1 ? 0 : prevIndex + 1)))
        setIndex(prevIndex => (index == properties.NFTs_in_category.length - 1 ? 0 : prevIndex + 1));
      }, 5000);
      return () => 
      {
        /* cleanup */
        clearInterval(timer);
      };
    /* on component render*/
    }, []);
    

    //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    //Note Remeber when indexing "Images_URL" there's a "_"
    let Value_of_Alternate = properties.img_to_be_used.replaceAll('_', '-');

    return(
            <div className="collapsed-stockroom">    
                <img src={Images_URL[properties.NFTs_in_category[index]]} className="stockroom-images" alt={Value_of_Alternate}></img>
                <span className="stockroom-text">{properties.word_for_span}</span>
            </div>
        );
}