import Parent_of_Grid from '../parent_of_grid';
import { Stockroom_Grid } from '../container/stockroom';

export default function Collection1_Grid()
{

    let Stockroom_Items = ["daypack", "high_tops"]

    return(
            <Parent_of_Grid grid_type="collection1" stockroom_items={Stockroom_Items}>
            </Parent_of_Grid>
    )
}