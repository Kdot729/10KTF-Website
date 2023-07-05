import Parent_of_Grid from '../parent_of_grid';

export default function Collection1_Grid()
{

    let items_in_category = ["daypack", "high_tops"]

    return(
            <Parent_of_Grid grid_type="collection1" items_in_category={items_in_category}>
            </Parent_of_Grid>
    )
}