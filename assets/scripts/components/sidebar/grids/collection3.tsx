import Parent_of_Grid from '../container/category';

export default function Collection3_Grid(): JSX.Element
{
    let items_in_category = ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"];
    
    return(
            <Parent_of_Grid category_of_grid="collection3" items_in_category={items_in_category}>
            </Parent_of_Grid>
    );
}