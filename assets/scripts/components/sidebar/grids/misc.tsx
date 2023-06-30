import Parent_of_Grid from "../parent_of_grid";
import { Stockroom_Grid } from '../container/stockroom_grid';

export default function Misc_Grid()
{   
    let Stockroom_Items = ["g_tag"]
    let Last_Stockroom_Item = Stockroom_Items.slice(-1)[0]

    return(
            <Parent_of_Grid grid_type="misc">
                <Stockroom_Grid stockroom_items={Stockroom_Items} text_for_span="Misc"/>
            </Parent_of_Grid>

    )
}