import Parent_of_Grid from '../parent_of_grid';
import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";

export default function Collection1_Grid()
{
    return(
            <Parent_of_Grid grid_type="collection1">
                <Vertical_Part stockroom_item="high_tops" text_for_span="Collection 1" />
                <Stockroom_Header stockroom_items={["daypack", "high_tops"]} />
            </Parent_of_Grid>
    )
}