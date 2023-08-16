import Category_Container from '../container/category';

export default function Grid(): JSX.Element
{
    let NFTs_in_category = {"Tool": ["thimble", "scissor", "tape"],
                            "Collection 1": ["daypack", "high_tops"],
                            "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"],
                            "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"],
                            "Misc": ["g_tag"]  
                            };
    
    for (const [key, value] of Object.entries(NFTs_in_category)) 
    {
        return(
            <Category_Container category_of_grid={ key } NFTs_in_category={value}>
            </Category_Container>
    )
                                // console.log(key, value);
    }
    // return(
    //         <Category_Container category_of_grid="tool" NFTs_in_category={NFTs_in_category}>
    //         </Category_Container>
    // );
}