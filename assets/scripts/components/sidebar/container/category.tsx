import { useGrid } from "../../data/custom_hook";
import { NFTs_in_Category1 } from "../nfts_in_category";
import { Testing } from "../rotating_images";

import { Rotating_Images } from "../rotating_images";

export function Category(): JSX.Element[]
{
    let [isToggle, {
		Display_Grid,
		Hide_Grid,
		setToggle
	  }] = useGrid(false);

    let Categories = {
        "Tool": ["thimble", "scissor", "tape"],
                            // "Collection 1": ["daypack", "high_tops"],
                            // "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"],
                            // "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"],
                            // "Misc": ["g_tag"]  
                            };


    let NFT_Category_Components = [];

    //Note Category is key. NFTs_in_Category is value
    for (let [Category_Name, NFTs_in_Category] of Object.entries(Categories)) 
    {
        NFT_Category_Components.push(
        
        //TODO onMouse stuff might be moved to the div?
        //TODO Text under image will be dealt with later
        <div className="div-for-changing-images"
        onMouseEnter={ setToggle } onMouseLeave={ Hide_Grid }>
            {/* onMouseLeave={ Hide_Grid } */}
            <Testing NFTs_in_category={ NFTs_in_Category } />
            {/* The div above "div-for-changing-images" has has a z index of 1 */}

            {/* {Condition_for_NFTs_in_Category1} */}
            <NFTs_in_Category1 placeholder={NFTs_in_Category}/>

        </div>)
    }

    return NFT_Category_Components.map((Component: JSX.Element) =>
                                    { 
                                        return Component 
                                    })

}

// export function NFT_Cateogry(properties: any): JSX.Element
// {

// 	let { NFTs_in_category, category_name } = properties

// 	let [isToggle, {
// 		Display_Grid,
// 		Hide_Grid,
// 		setToggle
// 	  }] = useGrid(false);



// 	let Condition_for_NFTs_in_Category1 = isToggle ? <NFTs_in_Category1 placeholder={NFTs_in_category}/>	 : null

// 	return (
// 			//TODO onMouse stuff might be moved to the div?
// 			//TODO Text under image will be dealt with later
// 			<div className="div-for-changing-images"
// 			onMouseEnter={ setToggle } onMouseLeave={ Hide_Grid }>
// 				{/* onMouseLeave={ Hide_Grid } */}
// 				<Testing NFTs_in_category={ NFTs_in_category } />
// 				{/* The div above "div-for-changing-images" has has a z index of 1 */}

// 				{/* {Condition_for_NFTs_in_Category1} */}
// 				<NFTs_in_Category1 placeholder={NFTs_in_category}/>

// 			</div>);
// }


function Modify_Word_for_Span_Element(word: string): string
{
    let Word_with_Capitalized_First_Letter = word.charAt(0).toUpperCase() + word.slice(1);
    let Last_Character_of_Word = Word_with_Capitalized_First_Letter.charAt(Word_with_Capitalized_First_Letter.length - 1);

    //Note Check if the last character of the text is a number
    if (+Last_Character_of_Word)
    {
        let Index_to_Insert_Space = Word_with_Capitalized_First_Letter.lastIndexOf(Last_Character_of_Word);
        let Word_Before_Space = Word_with_Capitalized_First_Letter.slice(0, Index_to_Insert_Space);
        let Number_After_Space = Word_with_Capitalized_First_Letter.slice(Index_to_Insert_Space);
        let Word_with_Space_Inserted = Word_Before_Space + " " +  Number_After_Space;
        return Word_with_Space_Inserted;
    }

    else
    {
        return Word_with_Capitalized_First_Letter;
    }
}
