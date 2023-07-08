import Parent_of_Grid from '../container/category';

export default function Tool_Grid(): JSX.Element
{
    let items_in_category = ["thimble", "scissor", "tape"];
    
    return(
            <Parent_of_Grid category_of_grid="tool" items_in_category={items_in_category}>
            </Parent_of_Grid>
    );
}