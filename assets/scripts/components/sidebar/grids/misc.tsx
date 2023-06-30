import Parent_of_Grid from "../parent_of_grid";

export default function Misc_Grid()
{   
    let Stockroom_Items = ["g_tag"]

    return(
            <Parent_of_Grid grid_type="misc" stockroom_items={Stockroom_Items}>
            </Parent_of_Grid>

    )
}