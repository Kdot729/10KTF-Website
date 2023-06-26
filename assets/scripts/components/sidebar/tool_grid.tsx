import Images_Generator from "./images_generator"
import {useState} from "react";
import Parent_of_Grid from './parent_of_grid';
import Vertical_Part from "./vertical_part";
import Tools_of_Hover_Part from "./hover_part";
export default function Tool_Grid()
{
  
    let Images_URL = Images_Generator()
    
    return(
            <Parent_of_Grid grid_type="tool">
                <Vertical_Part stockroom_item="tape" text_for_span="Tool">
                <Tools_of_Hover_Part stockroom_items={["thimble", "scissor", "tape"]}>
                </Tools_of_Hover_Part>
                </Vertical_Part>
            </Parent_of_Grid>
    )
}