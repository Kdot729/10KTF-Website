import { useGrid } from "../../custom_hooks/hover_effects";
import { Rotating_Image } from "./nft_images/rotating_image";
import { List_of_NFTs } from "../../custom_hooks/nft_context";
import { Specific_NFT } from "./nft/specific_nft";
import { All_Categories } from "../../custom_hooks/nft_context";
import { memo } from "react";
type Name_of_NFT_Categories = "Tool" | "Collection 1" | "Collection 2" | "Collection 3" | "Misc"

export function NFT_Categories(): JSX.Element[]
{
    let Categories: Record<Name_of_NFT_Categories, All_Categories> =    {
                                                                            "Tool": ["thimble", "scissor", "tape"],
                                                                            "Collection 1": ["daypack", "high_tops"],
                                                                            "Collection 2": ["socks", "snapback", "five_panel", "comfy_hoodie", "cat_ear_hoodie"],
                                                                            "Collection 3": ["combat_helmet", "kevlar_vest", "pilot_helmet", "sock_full_of_doorknobs", "fomo_sword", "flamethrower", "combat_boots"],
                                                                            "Misc": ["g_tag"]  
                                                                        };

    let NFT_Category_Components = [];

    let Annotating_Categories_Type = Object.entries(Categories) as [Name_of_NFT_Categories, All_Categories][];

    return Annotating_Categories_Type.map(([Category_Name, NFTs_in_Category]) => 
    { 
        console.log("🚀 ~ file: nft_categories.tsx:43 ~ Category_Name:", Category_Name);
        let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

        let Category_ID = `${Category_Name.toLowerCase().replace(" ","-")}-category`;

        // console.log("🚀 ~ file: nft_categories.tsx:29 ~ Category_ID:", Category_ID);
        let Condition_of_Specific_NFT = Boolean_of_Display ? <Specific_NFT /> : null;

        //CSS Search up div[id$="category"] to see CSS affecting the div
        return  <div id={ Category_ID } key={ Category_Name }
                    onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }>
                    <NFT_Context NFTs_in_Category={ NFTs_in_Category }>
                        <Rotating_Image />
                        {/* { Condition_of_Specific_NFT }            */}
                    </NFT_Context>
                </div>;

    });


    //TODO Need to get rid of for loop and use map. Look at this link https://stackoverflow.com/questions/40950546/react-js-right-way-to-iterate-over-object-instead-of-object-entries
    // for (let [Category_Name, NFTs_in_Category] of Annotating_Categories_Type) 
    // {
    //     let [ Boolean_of_Display, { Display_Grid, Hide_Grid, Set_Grid }] = useGrid(false);

    //     let Category_ID = `${Category_Name.toLowerCase().replace(" ","-")}-category`;

    //     let Condition_of_Specific_NFT = Boolean_of_Display ? <Specific_NFT /> : null;

    //     //CSS Search up div[id$="category"] to see CSS affecting the div
    //     let Div_for_Each_NFT_Category = <div id={ Category_ID } key={ Category_Name }
    //                                         onMouseEnter={ Display_Grid } onMouseLeave={ Hide_Grid }>
    //                                         <NFT_Context NFTs_in_Category={ NFTs_in_Category }>
    //                                             <Rotating_Image />
    //                                             { Condition_of_Specific_NFT }           
    //                                         </NFT_Context>
    //                                     </div>;

    //     NFT_Category_Components.push(Div_for_Each_NFT_Category);
    // };

    // return NFT_Category_Components;
};

const NFT_Context = (properties: any) => 
{
    let { NFTs_in_Category } = properties;

    return  (
            <List_of_NFTs.Provider value={ NFTs_in_Category }>
                {properties.children}
                {/* <Rotating_Image />

                { Condition_of_Specific_NFT }            */}
            </List_of_NFTs.Provider>
            );
};


//Delete? Don't think we need this function anymore
// function Modify_Word_for_Span_Element(word: string): string
// {
//     let Word_with_Capitalized_First_Letter = word.charAt(0).toUpperCase() + word.slice(1);
//     let Last_Character_of_Word = Word_with_Capitalized_First_Letter.charAt(Word_with_Capitalized_First_Letter.length - 1);

//     //Note Check if the last character of the text is a number
//     if (+Last_Character_of_Word)
//     {
//         let Index_to_Insert_Space = Word_with_Capitalized_First_Letter.lastIndexOf(Last_Character_of_Word);
//         let Word_Before_Space = Word_with_Capitalized_First_Letter.slice(0, Index_to_Insert_Space);
//         let Number_After_Space = Word_with_Capitalized_First_Letter.slice(Index_to_Insert_Space);
//         let Word_with_Space_Inserted = Word_Before_Space + " " +  Number_After_Space;
//         return Word_with_Space_Inserted;
//     }

//     else
//     {
//         return Word_with_Capitalized_First_Letter;
//     }
// }
