import { Image_of_NFT } from "./image_of_nft";
import { Span_of_NFT } from "./span_of_nft";
import { Display_Graphs_of_NFT } from "../graph/display_graphs_of_nft";
import { useGrid } from "../../data/custom_hook";
import { useState } from "react";
import { useBackground_Color } from "../../data/custom_hook";

export function NFT_Container()
{
    let [isToggle, { setToggle, Display_Grid, Hide_Grid} ] = useGrid(false);

    let Grid_of_NFT_Container = {
        display: "grid",
        gridColumn: `1 / span 1`,
        gridRow: "1",

        //Note Make sure columns add up to 150px. Image is 50px. Text is 100px
        gridTemplateColumns: `50px 100px`,
        gridAutoRows: "50px"
    }

    let Condtion_to_Display_Graphs_of_NFT = isToggle ? <Display_Graphs_of_NFT /> : null;

    let [Hover_Text_Background_Color, { Change_Color, Reset_Color } ] = useBackground_Color("#c9c7c5");

    // let [Hover_Text_Background_Color, Set_Hover_Text_Background_Color] = useState(false);

    // let Background_Color_for_Span = 
    // {
    //     backgroundColor: Hover_Text_Background_Color
    // };

    // let Change_Background_Color_of_Span_Element = () => 
    // {
    //     Set_Hover_Text_Background_Color(true);
    // };

    // let Reset_Background_Color_of_Span_Element = () => 
    // {
    //     Set_Hover_Text_Background_Color(false)
    // };

    return  (
            <div id="container-for-image-and-span" style={ {...Grid_of_NFT_Container, ...Hover_Text_Background_Color} } 
                onMouseEnter={ Change_Color } onMouseLeave={ Reset_Color }>
                <Image_of_NFT />
                <Span_of_NFT />
                <Display_Graphs_of_NFT /> 
                {/* { Condtion_to_Display_Graphs_of_NFT } */}
            </div>
            )
}