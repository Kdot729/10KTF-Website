import Parent_of_Grid from "../container/category";

export default function Misc_Grid(): JSX.Element
{   
    let items_in_category = ["g_tag"];

    return(
            <Parent_of_Grid category_of_grid="misc" items_in_category={items_in_category}>
            </Parent_of_Grid>

    );
}