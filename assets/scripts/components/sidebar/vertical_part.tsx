import Images_Generator from "./images_generator"

export default function Vertical_Part(properties: any)
{
    let Images_URL = Images_Generator();
    // Images_URL[properties.stockroom_item]
    // let Filepath_of_Image = 
    console.log(properties.stockroom_item)
    return(
            <div className="collapsed-stockroom">    
                <img src={Images_URL[properties.stockroom_item]} className="stockroom-images" alt={properties.stockroom_item}></img>
                <span className="stockroom-text">Tools</span>
            </div>
        )
}