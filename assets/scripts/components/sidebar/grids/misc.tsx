import Category_Container from "../container/category";

export default function Misc_Grid(): JSX.Element
{   
    let items_in_category = ["g_tag"];

    return(
            <Category_Container category_of_grid="misc" items_in_category={items_in_category}>
            </Category_Container>

    );
}