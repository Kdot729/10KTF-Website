import Category_Container from '../container/category';

export default function Collection3_Grid(): JSX.Element
{
    let items_in_category = ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"];
    
    return(
            <Category_Container category_of_grid="collection3" items_in_category={items_in_category}>
            </Category_Container>
    );
}