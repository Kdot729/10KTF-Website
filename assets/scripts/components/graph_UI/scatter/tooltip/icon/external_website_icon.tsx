import { Testing_Images_Generator } from "../../../../sidebar/nft_images/images_generator";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { CSSProperties } from "react";
import { Link } from "react-router-dom";
export function External_Website_Icon(): JSX.Element
{
    let { Column_Name, Value_of_Column } = Get_Hover_Context();
    let SVG = Testing_Images_Generator("svg");

    //Note Use this for the images
    let Dimensions_of_Etherscan_Image: CSSProperties =    { 
                                                    height: "30px", 
                                                    width: "30px",
                                                    gridColumn: `2 / span 1`,
                                                    gridAutoRows: `1 / span 1`
                                                };

    let Dimensions_of_Opensea_Image: CSSProperties =    { 
                                                            height: "30px", 
                                                            width: "30px",
                                                            gridColumn: `3 / span 1`,
                                                            gridAutoRows: `1 / span 1`
                                                        };

    let Dimensions_of_Zapper_SVG: CSSProperties =   { 
                                                        height: "30px", 
                                                        width: "30px",
                                                        gridColumn: `4 / span 1`,
                                                        gridAutoRows: `1 / span 1`
                                                    };


    let Dimensions_of_NFTGo: CSSProperties =    { 
                                                    height: "30px", 
                                                    width: "30px",
                                                    gridColumn: `5 / span 1`,
                                                    gridAutoRows: `1 / span 1`
                                                };
    let Dimensions_of_Flip_SVG: CSSProperties =     { 
                                                        height: "30px", 
                                                        width: "30px",
                                                        gridColumn: `6 / span 1`,
                                                        gridAutoRows: `1 / span 1`
                                                    };
    let Dimensions_of_Upshot_SVG: CSSProperties =   { 
                                                        height: "30px", 
                                                        width: "30px",
                                                        gridColumn: `7 / span 1`,
                                                        gridAutoRows: `1 / span 1`
                                                    };



    switch (Column_Name)
    {
        case "Hash":
            var Etherscan_URL = `https://etherscan.io/tx/${Value_of_Column}`;
            return  (
                    <button>
                        <Link to={ Etherscan_URL } target="_blank" rel="noopener noreferrer">
                            <img style={ Dimensions_of_Etherscan_Image } src={ SVG["etherscan"]}></img>
                        </Link>
                    </button>
                    );

        case "Seller":
        case "Buyer":
            var Etherscan_URL = `https://etherscan.io/tokenholdings?a=${Value_of_Column}`
            let Opensea_URL = `https://opensea.io/${Value_of_Column}`
            let Zapper_URL = `https://zapper.xyz/account/${Value_of_Column}?tab=nft`;

            //TODO Need to add space for NFTGo, Flip, Upshot
            let NFTGo_URL = `https://nftgo.io/account/ETH/${Value_of_Column}/NFT`;
            let Flip_URL = `https://flip.xyz/art/wallets/${Value_of_Column}/collections`;
            let Upshot_URL = `https://app.upshot.xyz/user/${Value_of_Column}`
            //Note Copied Zapper.fi logo svg from their website 
            return  (
                    <>
                        <button>
                        <Link to={ Etherscan_URL } target="_blank" rel="noopener noreferrer">
                            <img style={ Dimensions_of_Etherscan_Image } src={ SVG["etherscan"]}></img>
                        </Link>
                        </button>
                        <button>
                            <Link to={ Opensea_URL } target="_blank" rel="noopener noreferrer">
                                <img style={ Dimensions_of_Opensea_Image } src={ SVG["opensea"]}></img>
                            </Link>
                        </button>
                        <button>
                            <Link to={ Zapper_URL } target="_blank" rel="noopener noreferrer">
                            <svg style={ Dimensions_of_Zapper_SVG } viewBox="0 0 500 500" fill="none" id="zapper.fi" xmlns="http://www.w3.org/2000/svg">
                                <path id="logo_exterior" d="M500 250C500 111.929 388.071 0 250 0C111.929 0 0 111.929 0 250C0 388.071 111.929 500 250 500C388.071 500 500 388.071 500 250Z" fill="#784FFE"></path>
                                <path id="logo_interior" fillRule="evenodd" clipRule="evenodd" d="M154.338 187.869L330.605 187L288.404 250.6L388 250.118L345.792 312.652L168.382 313.787L211.25 250.633L112 250.595L154.338 187.869Z" fill="white"></path>
                            </svg>
                            </Link>
                        </button>
                        <button>
                            <Link to={ NFTGo_URL } target="_blank" rel="noopener noreferrer">
                                <img style={ Dimensions_of_NFTGo } src={ SVG["nftgo"]}></img>
                            </Link>
                        </button>
                        <button>
                            <Link to={ Flip_URL } target="_blank" rel="noopener noreferrer">
                            <img style={ Dimensions_of_Flip_SVG } src={ SVG["flip"]}></img>
                            </Link>
                        </button>
                        <button style={ Dimensions_of_Upshot_SVG }>
                            <Link to={ Upshot_URL } target="_blank" rel="noopener noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" color="inherit">
                                    <path d="M16,32a15.87,15.87,0,1,1,6.21-1.25A16,16,0,0,1,16,32Zm0-15.95v1.61a8.08,8.08,0,0,1-1,4.09,5.94,5.94,0,0,1-2.85,2.5,9.9,9.9,0,0,0,3.88.72,10.46,10.46,0,0,0,3.29-.5A6.4,6.4,0,0,0,21.75,23a6.18,6.18,0,0,0,1.46-2.3,9.11,9.11,0,0,0,.5-3.07V16.05ZM8.29,7.14v8.91H16V14.44a8.08,8.08,0,0,1,1-4.09,6,6,0,0,1,2.84-2.5,9,9,0,0,0-2.7-.66A4.85,4.85,0,0,0,15,9a5,5,0,0,1-1.66-1.83h-.09A4.93,4.93,0,0,0,11.05,9,4.84,4.84,0,0,1,9.4,7.14Z" fill="#0091ff"></path>
                                </svg>
                            </Link>
                        </button>
                    </>
                    );

        default:
            return null;
    }
};