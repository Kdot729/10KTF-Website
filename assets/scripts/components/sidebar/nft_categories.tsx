import { useGrid } from "../data/custom_hook";
import { Horizontal_Bar_of_NFTs } from "./horitzontal_bar_of_nfts";
import { Rotating_Image } from "./rotating_image";
import { List_of_NFTs } from "../data/custom_hook";
import { Specific_NFT } from "./nft/specific_nft";
export function NFT_Categories(): JSX.Element[]
{
    let Categories =    {
                            "Tool": ["thimble"],
                            // "Tool": ["thimble", "scissor", "tape"],
                            // "Collection 1": ["daypack", "high_tops"],
                            // "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"],
                            // "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"],
                            // "Misc": ["g_tag"]  
                        };



    let NFT_Category_Components = [];

    //Note Category is key. NFTs_in_Category is value
    for (let [Category_Name, NFTs_in_Category] of Object.entries(Categories)) 
    {

        let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(false);

        let Category_ID = `${Category_Name.toLowerCase().replace(" ","-")}-category`;

        let Condition_for_Horizontal_Bar_of_NFTs = isToggle ? <Horizontal_Bar_of_NFTs /> : null;

        //CSS Search up div[id$="category"] to see CSS affecting the div
        let Div_for_Each_NFT_Category = <div id={ Category_ID } key={ Category_Name }
                                            onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }>

                                            <List_of_NFTs.Provider value={ NFTs_in_Category }>
                                                <Rotating_Image />

                                                { isToggle ? <Specific_NFT /> : null }           
                                                {/* <Specific_NFT /> */}
                                                {/* { Condition_for_Horizontal_Bar_of_NFTs } */}
                                            </List_of_NFTs.Provider>
                                        </div>

        NFT_Category_Components.push(Div_for_Each_NFT_Category)
    };

    return NFT_Category_Components.map((NFT_Category_Component: JSX.Element) =>
                                    { 
                                        return NFT_Category_Component 
                                    });
};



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
