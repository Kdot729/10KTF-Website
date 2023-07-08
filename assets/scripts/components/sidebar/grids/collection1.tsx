import Parent_of_Grid from '../container/category';

export default function Collection1_Grid(): JSX.Element
{

    let items_in_category = ["daypack", "high_tops"];

    return(
            <Parent_of_Grid category_of_grid="collection1" items_in_category={items_in_category}>
            </Parent_of_Grid>
        );
}