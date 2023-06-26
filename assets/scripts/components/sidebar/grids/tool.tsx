import Parent_of_Grid from '../parent_of_grid';
import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";
export default function Tool_Grid()
{
    return(
            <Parent_of_Grid grid_type="tool">
                <Vertical_Part stockroom_item="tape" text_for_span="Tool" />
                <Stockroom_Header stockroom_items={["thimble", "scissor", "tape"]} />
            </Parent_of_Grid>
    )
}