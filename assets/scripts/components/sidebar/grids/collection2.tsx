import Images_Generator from "../images_generator"
import Parent_of_Grid from '../parent_of_grid';
import Vertical_Part from "../vertical_part";
import Tools_of_Hover_Part from "../stockroom_header";

export default function Collection2_Grid()
{
    let Images_URL = Images_Generator()

    return(
            <Parent_of_Grid grid_type="collection2">
                <Vertical_Part stockroom_item="cat_ear_hoodie" text_for_span="Collection 2" />
                <Tools_of_Hover_Part stockroom_items={["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"]} />
            </Parent_of_Grid>
    )
} 