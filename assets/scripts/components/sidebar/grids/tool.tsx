import Category_Container from '../container/category';

export default function Tool_Grid(): JSX.Element
{
    let items_in_category = ["thimble", "scissor", "tape"];
    
    return(
            <Category_Container category_of_grid="tool" items_in_category={items_in_category}>
            </Category_Container>
    );
}