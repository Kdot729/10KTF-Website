import Category_Container from '../container/category';

export default function Collection2_Grid(): JSX.Element
{
    let NFTs_in_category = ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"];

    
    return(
            <Category_Container category_of_grid="collection2" NFTs_in_category={NFTs_in_category}>
            </Category_Container>
    );
} 