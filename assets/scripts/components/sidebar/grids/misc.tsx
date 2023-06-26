import Parent_of_Grid from "../parent_of_grid";
import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";

export default function Misc_Grid()
{   

    return(
            <Parent_of_Grid grid_type="misc">
                <Vertical_Part stockroom_item="g_tag" text_for_span="Misc"/>
                <Stockroom_Header stockroom_items={["g_tag"]} />
            </Parent_of_Grid>

    )
}