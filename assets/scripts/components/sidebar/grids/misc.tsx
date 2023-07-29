import Category_Container from "../container/category";

export default function Misc_Grid(): JSX.Element
{   
    let NFTs_in_category = ["g_tag"];

    return(
            <Category_Container category_of_grid="misc" NFTs_in_category={NFTs_in_category}>
            </Category_Container>

    );
}