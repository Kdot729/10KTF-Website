import Parent_of_Grid from "../parent_of_grid";

export default function Misc_Grid()
{   
    let items_in_category = ["g_tag"]

    return(
            <Parent_of_Grid grid_type="misc" items_in_category={items_in_category}>
            </Parent_of_Grid>

    )
}