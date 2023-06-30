import Parent_of_Grid from '../parent_of_grid';
import { Stockroom_Grid } from '../container/stockroom_grid';

export default function Collection1_Grid()
{

    let Stockroom_Items = ["daypack", "high_tops"]

    return(
            <Parent_of_Grid grid_type="collection1">
                <Stockroom_Grid stockroom_items={Stockroom_Items} text_for_span="Collection 1"/>
            </Parent_of_Grid>
    )
}