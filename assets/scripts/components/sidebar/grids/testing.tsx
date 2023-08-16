import Category_Container from '../container/category';

export default function Tool_Grid(): JSX.Element
{
    let NFTs_in_category = {"Tool": ["thimble", "scissor", "tape"],
                            "Collection 1": ["daypack", "high_tops"],
                            "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"],
                            "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"],
                            "Misc": ["g_tag"]  
                            };
    
    return(
            <Category_Container category_of_grid="tool" NFTs_in_category={NFTs_in_category}>
            </Category_Container>
    );
}