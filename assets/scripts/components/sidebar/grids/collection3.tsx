import Parent_of_Grid from '../parent_of_grid';

export default function Collection3_Grid()
{
    let Stockroom_Items = ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"]
    
    return(
            <Parent_of_Grid grid_type="collection3" stockroom_items={Stockroom_Items}>
            </Parent_of_Grid>
    )
}