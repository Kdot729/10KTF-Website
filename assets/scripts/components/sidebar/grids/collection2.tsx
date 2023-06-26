import Parent_of_Grid from '../parent_of_grid';
import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";

export default function Collection2_Grid()
{

    return(
            <Parent_of_Grid grid_type="collection2">
                <Vertical_Part stockroom_item="cat_ear_hoodie" text_for_span="Collection 2" />
                <Stockroom_Header stockroom_items={["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"]} />
            </Parent_of_Grid>
    )
} 