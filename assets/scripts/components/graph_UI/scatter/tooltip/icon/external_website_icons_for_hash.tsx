
export function External_Website_Icons_for_Hash()
{
    let { Column_Name, Value_of_Column } = Get_Hover_Context();

    let Button_to_NFT_Website = [];

    let Website_URLs: Emtpy_Dictionary = {};
    // let Only_Website_URLs: URLs_for_Addresses =     {
    //                                                     opensea: `https://opensea.io/${Value_of_Column}`,
    //                                                     zapper: `https://zapper.xyz/account/${Value_of_Column}?tab=nft`,
    //                                                     nftgo: `https://nftgo.io/account/ETH/${Value_of_Column}/NFT`,
    //                                                     flip: `https://flip.xyz/art/wallets/${Value_of_Column}/collections`,
    //                                                     upshot: `https://app.upshot.xyz/user/${Value_of_Column}`
    //                                                 };
    
    switch (Column_Name)
    {
        case "Hash":
            Website_URLs =  URLs_for_Hash(Value_of_Column as string)
        case "Seller":
        case "Buyer":
            Website_URLs = URLs_for_Address(Value_of_Column as string);
            break;
        default:
            //Note If default executes. We'll ignore the loop
            return null;
    };

    //Note Category is key. NFTs_in_Category is value
    for (let [NFT_Website, NFT_URL] of Object.entries(Website_URLs)) 
    {
        let Image_of_SVG_Element = Render_Image_or_SVG(NFT_Website);
        let Button_of_NFT_Website = <button>
                                        <Link to={ NFT_URL } target="_blank" rel="noopener noreferrer">
                                            { Image_of_SVG_Element }
                                        </Link>
                                    </button>;

        Button_to_NFT_Website.push(Button_of_NFT_Website);
    };
                    
    return Button_to_NFT_Website;     
}