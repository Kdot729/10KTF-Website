import Parent_of_Grid from '../parent_of_grid';
import { Stockroom_Grid } from '../container/stockroom_grid';

export default function Collection2_Grid()
{
    let Stockroom_Items = ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"]

    
    return(
            <Parent_of_Grid grid_type="collection2">
                <Stockroom_Grid stockroom_items={Stockroom_Items} text_for_span="Collection 2"/>
            </Parent_of_Grid>
    )
} 