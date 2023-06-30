import Parent_of_Grid from '../parent_of_grid';
import { Stockroom_Grid } from '../container/stockroom_grid';

export default function Collection3_Grid()
{
    let Stockroom_Items = ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"]
    
    return(
            <Parent_of_Grid grid_type="collection3">
                <Stockroom_Grid stockroom_items={Stockroom_Items} text_for_span="Collection 3"/>
            </Parent_of_Grid>
    )
}