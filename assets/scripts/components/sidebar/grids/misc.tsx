import Images_Generator from "../images_generator"
import Parent_of_Grid from "../parent_of_grid";
import Vertical_Part from "../vertical_part";
import Tools_of_Hover_Part from "../stockroom_header";

export default function Misc_Grid()
{   

    let Images_URL = Images_Generator()

    return(
            <Parent_of_Grid grid_type="misc">
                <Vertical_Part stockroom_item="g_tag" text_for_span="Misc"/>
                <Tools_of_Hover_Part stockroom_items={["g_tag"]} />
            </Parent_of_Grid>

    )
}