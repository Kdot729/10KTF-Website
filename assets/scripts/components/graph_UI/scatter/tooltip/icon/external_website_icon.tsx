import { Testing_Images_Generator } from "../../../../sidebar/nft_images/images_generator";
import { Get_Hover_Context } from "../../../../../custom_hooks/hover_info_context";
import { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Address_Buttons } from "./address_buttons";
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
                return <Address_Buttons />;
        default:
            return null;
    };
};