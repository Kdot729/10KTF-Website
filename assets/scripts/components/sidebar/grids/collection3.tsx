import Parent_of_Grid from '../parent_of_grid';
import Vertical_Part from "../vertical_part";
import Stockroom_Header from "../stockroom_header";

export default function Collection3_Grid()
{
    return(
            <Parent_of_Grid grid_type="collection3">
                <Vertical_Part stockroom_item="combat_boots" text_for_span="Collection 3" />
                <Stockroom_Header stockroom_items={["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"]} />
            </Parent_of_Grid>
    )
}