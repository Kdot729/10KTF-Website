import { Link } from "react-router-dom";
import { Generate_Images } from "../../../../sidebar/nft_images/images_generator";
import { CSSProperties } from "react";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { Sizing } from "../../../../../type_annotations/tooltip";

type Etherscan = "etherscan";
type Available_NFT_Websites = "opensea" | "nftgo" |  "flip" | "debank" | "zapper"  | "upshot" | Etherscan ;

type Available_URL_of_NFT_Websites_for_Hash = `https://etherscan.io/tx/${string}`;

type Available_URL_of_NFT_Websites_for_Address =    `https://etherscan.io/tokenholdings?a=${string}` | 
                                                    `https://opensea.io/${string}` |
                                                    `https://zapper.xyz/account/${string}?tab=nft` |
                                                    `https://nftgo.io/account/ETH/${string}/NFT` |
                                                    `https://flip.xyz/art/wallets/${string}/collections` |
                                                    `https://app.upshot.xyz/user/${string}` | 
                                                    `https://etherscan.io/tokenholdings?a=${string}` |
                                                    `https://debank.com/profile/${string}/nft`;

type All_Available_URL_of_NFT_Websites = Available_URL_of_NFT_Websites_for_Hash | Available_URL_of_NFT_Websites_for_Address;

type Format_of_Address =  {
                            [key in Available_NFT_Websites]: Available_URL_of_NFT_Websites_for_Address;
                        };

type Format_of_Hash = {
                        [key in Etherscan]: Available_URL_of_NFT_Websites_for_Hash;
                    };


export function External_Website_Icon_for_Hash(): Format_of_Hash
{
    let { Value_of_Column } = Get_Hover_Context();

    return  {
                etherscan: `https://etherscan.io/tx/${Value_of_Column}`
            };
};


export function External_Website_Icon_for_Address(): Format_of_Address
{
    let { Value_of_Column } = Get_Hover_Context();

    return  {
                opensea: `https://opensea.io/${Value_of_Column}`,
                nftgo: `https://nftgo.io/account/ETH/${Value_of_Column}/NFT`,
                flip: `https://flip.xyz/art/wallets/${Value_of_Column}/collections`,
                debank: `https://debank.com/profile/${Value_of_Column}/nft`,
                zapper: `https://zapper.xyz/account/${Value_of_Column}?tab=nft`,
                upshot: `https://app.upshot.xyz/user/${Value_of_Column}`,
                etherscan: `https://etherscan.io/tokenholdings?a=${Value_of_Column}`
            };
};

export function External_Website_Icons(): JSX.Element[] | null
{
    let { Column_Name } = Get_Hover_Context();

    switch (Column_Name)
    {
        case "Hash":
            return Create_Logo_Buttons(External_Website_Icon_for_Hash());
        case "Seller":
        case "Buyer":
            return Create_Logo_Buttons(External_Website_Icon_for_Address());
        default:
            return null;
    };
};

function Create_Logo_Buttons(Website_Names_and_URLs: Format_of_Hash | Format_of_Address): JSX.Element[]
{
    let Logos_of_NFT_Websites = [];

    let Annotating_Website_Names_and_URLs_Type = Object.entries(Website_Names_and_URLs) as [Available_NFT_Websites, All_Available_URL_of_NFT_Websites][];

    //Note NFT_Website is key which is type of Available_NFT_Websites
    //Note NFT_URL is value which is type of All_Available_URL_of_NFT_Websites
    for (let [NFT_Website, NFT_URL] of Annotating_Website_Names_and_URLs_Type)
    {
        let Image_of_SVG_Element = Render_Website_Logo(NFT_Website);
        let Buttons_of_NFT_Website_with_Links = <button key={ NFT_Website }>
                                                    <Link to={ NFT_URL } target="_blank" rel="noopener noreferrer">
                                                        { Image_of_SVG_Element }
                                                    </Link>
                                                </button>;

        Logos_of_NFT_Websites.push(Buttons_of_NFT_Website_with_Links);
    };
                    
    return Logos_of_NFT_Websites;  
};

function Render_Website_Logo(NFT_Website: Available_NFT_Websites): JSX.Element
{
    //Note Don't need to explicitly say the grid column position because it automatically places it in the right spot
    let Dimensions_of_Icon: Sizing =    { 
                                            height: "30px", 
                                            width: "30px"
                                        };

    let SVG_of_Website_Logos = Generate_Images("svg");

    switch (NFT_Website)
    {
        case "opensea":
        case "nftgo":
        case "flip":
        case "debank":
        case "etherscan":
            return <img style={ Dimensions_of_Icon } src={ SVG_of_Website_Logos[NFT_Website]}></img>;
        case "zapper":
            //Note Copied Zapper.fi svg from their website by inspecting element
            return  (
                    <svg style={ Dimensions_of_Icon } viewBox="0 0 500 500" fill="none" id="zapper.fi" xmlns="http://www.w3.org/2000/svg">
                        <path id="logo_exterior" d="M500 250C500 111.929 388.071 0 250 0C111.929 0 0 111.929 0 250C0 388.071 111.929 500 250 500C388.071 500 500 388.071 500 250Z" fill="#784FFE"></path>
                        <path id="logo_interior" fillRule="evenodd" clipRule="evenodd" d="M154.338 187.869L330.605 187L288.404 250.6L388 250.118L345.792 312.652L168.382 313.787L211.25 250.633L112 250.595L154.338 187.869Z" fill="white"></path>
                    </svg>
                    );
        case "upshot":
            //Note Copied Upshot svg from their website by inspecting element
            return  (
                    <svg style={ Dimensions_of_Icon } xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" color="inherit">
                        <path d="M16,32a15.87,15.87,0,1,1,6.21-1.25A16,16,0,0,1,16,32Zm0-15.95v1.61a8.08,8.08,0,0,1-1,4.09,5.94,5.94,0,0,1-2.85,2.5,9.9,9.9,0,0,0,3.88.72,10.46,10.46,0,0,0,3.29-.5A6.4,6.4,0,0,0,21.75,23a6.18,6.18,0,0,0,1.46-2.3,9.11,9.11,0,0,0,.5-3.07V16.05ZM8.29,7.14v8.91H16V14.44a8.08,8.08,0,0,1,1-4.09,6,6,0,0,1,2.84-2.5,9,9,0,0,0-2.7-.66A4.85,4.85,0,0,0,15,9a5,5,0,0,1-1.66-1.83h-.09A4.93,4.93,0,0,0,11.05,9,4.84,4.84,0,0,1,9.4,7.14Z" fill="#0091ff"></path>
                    </svg>
                    );
    };
};