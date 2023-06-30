import Parent_of_Grid from '../parent_of_grid';
import { Stockroom_Grid } from '../container/stockroom_grid';

export default function Tool_Grid()
{
    let Stockroom_Items = ["thimble", "scissor", "tape"]
    
    return(
            <Parent_of_Grid grid_type="tool">
                <Stockroom_Grid stockroom_items={Stockroom_Items} text_for_span="Tool"/>
            </Parent_of_Grid>
    )
}