import Parent_of_Grid from '../container/category';

export default function Collection2_Grid(): JSX.Element
{
    let items_in_category = ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"];

    
    return(
            <Parent_of_Grid category_of_grid="collection2" items_in_category={items_in_category}>
            </Parent_of_Grid>
    );
} 