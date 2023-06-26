import Images_Generator from "./images_generator"
import Parent_of_Grid from './parent_of_grid';
import Vertical_Part from "./vertical_part";
import Tools_of_Hover_Part from "./hover_part";
export default function Collection1_Grid()
{
    let Images_URL = Images_Generator()
 

    return(
            <Parent_of_Grid grid_type="collection1">
                    <Vertical_Part stockroom_item="high_tops" text_for_span="Collection 1" />
                        <Tools_of_Hover_Part stockroom_items={["daypack", "high_tops"]} />
            </Parent_of_Grid>
    )
}