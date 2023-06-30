import Parent_of_Grid from '../parent_of_grid';
import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";
import { Stockroom_Grid } from './stockroom_grid';
export default function Tool_Grid()
{
    let Stockroom_Items = ["thimble", "scissor", "tape"]
    let Last_Stockroom_Item = Stockroom_Items.slice(-1)[0]
    
    return(
            <Parent_of_Grid grid_type="tool">
                <Stockroom_Grid stockroom_items={Stockroom_Items}/>
                {/* <Vertical_Part stockroom_item={Last_Stockroom_Item} text_for_span="Tool" />
                <Stockroom_Header stockroom_items={Stockroom_Items} /> */}
            </Parent_of_Grid>
    )
}