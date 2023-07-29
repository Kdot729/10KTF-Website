import Category_Container from '../container/category';

export default function Tool_Grid(): JSX.Element
{
    let NFTs_in_category = ["thimble", "scissor", "tape"];
    
    return(
            <Category_Container category_of_grid="tool" NFTs_in_category={NFTs_in_category}>
            </Category_Container>
    );
}