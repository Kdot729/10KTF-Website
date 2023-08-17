import Category_Container from '../container/category';

export function Category(): JSX.Element[]
{
    let Categories = {
        "Tool": ["thimble", "scissor", "tape"],
                            // "Collection 1": ["daypack", "high_tops"],
                            // "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"],
                            // "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"],
                            // "Misc": ["g_tag"]  
                            };

    let List_of_Components = [];

    //Note Category is key. NFTs_in_Category is value
    for (let [Category, NFTs_in_Category] of Object.entries(Categories)) 
    {
            List_of_Components.push(<Category_Container key={ Category } category_of_grid={ Category } NFTs_in_category={ NFTs_in_Category } />)
    }

    return List_of_Components.map((Component: JSX.Element) =>
                                    { 
                                        return Component 
                                    })

}