import Images_Generator from "./images_generator"
import { useRef, useState } from "react";
import { Get_Isolated_NFT_in_Category } from "../data/custom_hook";

export function Image_of_NFT(): JSX.Element
{
    let Isolated_NFT = Get_Isolated_NFT_in_Category();
    let [Hover_Text_Background_Color, Set_Hover_Text_Background_Color] = useState(false);

    let Background_Color_for_Span = 
    {
        backgroundColor: Hover_Text_Background_Color ? "blue" : "#c9c7c5",
    };
    
    let Images_URL = Images_Generator();
    let Image_and_Text_for_NFT_Reference = useRef({}) as any;

    // let { Value_of_Alternate_Text, Value_of_ID, Capitalized_and_Spaced_Word} = Modifying_NFT_Text(Isolated_NFT);
    return <img src={ Images_URL[Isolated_NFT] } className="stockroom-images" alt={ "" }></img>;

}