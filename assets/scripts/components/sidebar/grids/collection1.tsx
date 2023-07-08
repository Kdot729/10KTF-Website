import Category_Container from '../container/category';

export default function Collection1_Grid(): JSX.Element
{

    let items_in_category = ["daypack", "high_tops"];

    return(
            <Category_Container category_of_grid="collection1" items_in_category={items_in_category}>
            </Category_Container>
        );
}