import Parent_of_Grid from "../parent_of_grid";
import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";

export default function Misc_Grid()
{   
    let Stockroom_Items = ["g_tag"]
    let Last_Stockroom_Item = Stockroom_Items.slice(-1)[0]

    return(
            <Parent_of_Grid grid_type="misc">
                <Vertical_Part stockroom_item={Last_Stockroom_Item} text_for_span="Misc"/>
                <Stockroom_Header stockroom_items={Stockroom_Items} />
            </Parent_of_Grid>

    )
}