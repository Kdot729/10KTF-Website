import Images_Generator from "./images_generator"

export default function Vertical_Sidebar(properties: any): JSX.Element
{
    let Images_URL = Images_Generator();

    //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
    //Note Remeber when indexing "Images_URL" there's a "_"
    let Value_of_Alternate = properties.img_to_be_used.replaceAll('_', '-');

    return(
            <div className="collapsed-stockroom">    
                <img src={Images_URL[properties.img_to_be_used]} className="stockroom-images" alt={Value_of_Alternate}></img>
                <span className="stockroom-text">{properties.word_for_span}</span>
            </div>
        );
}