import Category_Container from '../container/category';

export default function Grid(): JSX.Element[]
{
    let Categories = {"Tool": ["thimble", "scissor", "tape"],
                            "Collection 1": ["daypack", "high_tops"],
                            "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"],
                            "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"],
                            "Misc": ["g_tag"]  
                            };
    

    let Name_of_Category: string[]= [];
    let NFTs_in_Category: string[][]  = [];

    // for (const [key, value] of Object.entries(Categories)) 
    // {
    //     Name_of_Category.push(key);
    //     NFTs_in_Category.push(value);
    //                          // console.log(key, value);
    // }
    // console.log(Name_of_Category.length, NFTs_in_Category.length)

    // return Name_of_Category.map((Category: string, index: number) =>
    //     {
    //         return <Category_Container key={ Category } category_of_grid={ Category } NFTs_in_category={ NFTs_in_Category[index] } />
    //     }
    // )


    let Placeholder = [];
    for (const [key, value] of Object.entries(Categories)) 
    {
            Placeholder.push(<Category_Container key={ key } category_of_grid={ key } NFTs_in_category={value} />)
    }
        
    //                             // console.log(key, value);
    // }

    return Placeholder.map((Component: JSX.Element) =>{ return Component})
    // return(
    //         <Category_Container category_of_grid="tool" NFTs_in_category={NFTs_in_category}>
    //         </Category_Container>
    // );
}