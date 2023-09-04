import { Link } from "react-router-dom";
import { Generate_Images } from "../../../../sidebar/nft_images/images_generator";
import { CSSProperties } from "react";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";

type Available_NFT_Websites = "opensea" | "zapper" | "nftgo" | "flip" | "upshot" | "etherscan";
type Available_URL_of_NFT_Websites =    `https://etherscan.io/tx/${string}` | 
                                        `https://opensea.io/${string}` |
                                        `https://zapper.xyz/account/${string}?tab=nft` |
                                        `https://nftgo.io/account/ETH/${string}/NFT` |
                                        `https://flip.xyz/art/wallets/${string}/collections` |
                                        `https://app.upshot.xyz/user/${string}` | 
                                        `https://etherscan.io/tokenholdings?a=${string}`;

type ActionInstances =  {
                            [key in Available_NFT_Websites]: Available_URL_of_NFT_Websites;
                        };

//! Testing above. Go to Ahttps://stackoverflow.com/questions/54438012/an-index-signature-parameter-type-cannot-be-a-union-type-consider-using-a-mappe for more infot
interface URLs_for_Hash
{
    // [key in Available_NFT_Websites]: string;
    [URL: string]: string;
    etherscan: `https://etherscan.io/tx/${string}`;
};

export function External_Website_Icon_for_Hash(): URLs_for_Hash
{

    let { Value_of_Column } = Get_Hover_Context();

    //TODO Add DeBank
    return  {
                etherscan: `https://etherscan.io/tx/${Value_of_Column}`
            };
};

interface URLs_for_Addresses
{
    [URL: string]: string;
    opensea: `https://opensea.io/${string}`;
    zapper: `https://zapper.xyz/account/${string}?tab=nft`;
    nftgo: `https://nftgo.io/account/ETH/${string}/NFT`;
    flip: `https://flip.xyz/art/wallets/${string}/collections`;
    upshot: `https://app.upshot.xyz/user/${string}`;
    etherscan: `https://etherscan.io/tokenholdings?a=${string}`;
};

export function External_Website_Icon_for_Address(): URLs_for_Addresses
{

    let { Value_of_Column } = Get_Hover_Context();

    //TODO Add DeBank
    return  {
        opensea: `https://opensea.io/${Value_of_Column}`,
        zapper: `https://zapper.xyz/account/${Value_of_Column}?tab=nft`,
        nftgo: `https://nftgo.io/account/ETH/${Value_of_Column}/NFT`,
        flip: `https://flip.xyz/art/wallets/${Value_of_Column}/collections`,
        upshot: `https://app.upshot.xyz/user/${Value_of_Column}`,
        etherscan: `https://etherscan.io/tokenholdings?a=${Value_of_Column}`
    };
};

export function External_Website_Icons()
{
    let { Column_Name } = Get_Hover_Context();
    console.log("🚀 ~ file: external_website_icons.tsx:53 ~ Column_Name:", Column_Name);

    switch (Column_Name)
    {
        case "Hash":
            return Create_Buttons(External_Website_Icon_for_Hash());
        case "Seller":
        case "Buyer":
            return Create_Buttons(External_Website_Icon_for_Address());
        default:
            return null;

    };
}


function Create_Buttons(Website_URLs: URLs_for_Addresses | URLs_for_Hash)
{
    let Button_to_NFT_Website = [];

    //Note Category is key. NFTs_in_Category is value
    for (let [NFT_Website, NFT_URL] of Object.entries(Website_URLs) as [Available_NFT_Websites, string][])
    {
        let Image_of_SVG_Element = Render_Image_or_SVG(NFT_Website);
        let Button_of_NFT_Website = <button key={ NFT_Website }>
                                        <Link to={ NFT_URL } target="_blank" rel="noopener noreferrer">
                                            { Image_of_SVG_Element }
                                        </Link>
                                    </button>;

        Button_to_NFT_Website.push(Button_of_NFT_Website);
    };
                    
    return Button_to_NFT_Website;  
};

function Render_Image_or_SVG(NFT_Website: Available_NFT_Websites): JSX.Element
{
    //Note Don't need to explicitly say the grid column position because it automatically places it in the right spot
    let Dimensions_of_Icon: CSSProperties = { 
                                                height: "30px", 
                                                width: "30px"
                                            };

    let SVG = Generate_Images("svg");

    switch (NFT_Website)
    {
        case "etherscan":
        case "opensea":
        case "nftgo":
        case "flip":
            return <img style={ Dimensions_of_Icon } src={ SVG[NFT_Website]}></img>;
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