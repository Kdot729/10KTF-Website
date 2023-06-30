import Parent_of_Grid from '../parent_of_grid';

export default function Tool_Grid()
{
    let Stockroom_Items = ["thimble", "scissor", "tape"]
    
    return(
            <Parent_of_Grid grid_type="tool" stockroom_items={Stockroom_Items}>
            </Parent_of_Grid>
    )
}