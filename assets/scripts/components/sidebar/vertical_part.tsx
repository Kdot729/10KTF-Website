import Images_Generator from "./images_generator"
import Tools_of_Hover_Part from "./hover_part";
export default function Vertical_Part(properties: any)
{
    let Images_URL = Images_Generator();

    //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    //Note Remeber when indexing "Images_URL" there's a "_"
    let Value_of_Alternate = properties.stockroom_item.replaceAll('_', '-')

    console.log(properties.stockroom_item)
    return(
            <div className="collapsed-stockroom">    
                <img src={Images_URL[properties.stockroom_item]} className="stockroom-images" alt={Value_of_Alternate}></img>
                <span className="stockroom-text">{properties.text_for_span}</span>
            </div>
        )
}