import { Images_Generator_SVG } from "../../../sidebar/nft_images/images_generator";
import { Testing_Images_Generator } from "../../../sidebar/nft_images/images_generator";
export function External_Website_Icon()
{
    console.table(Testing_Images_Generator("jpeg"))
    let SVG = Images_Generator_SVG()
    //Note Use this for the images
    let Testing_Image = { 
        height: "30px", 
        width: "30px",
        gridColumn: `2 / span 1`,
        gridAutoRows: `1 / span 1`,

    };

    //Note Copied Zapper.fi logo svg from their website 
    return  (
            <img src={ SVG["etherscan"]}></img>
            // <svg width="30" height="30" viewBox="0 0 500 500" fill="none" id="zapper.fi">
            //     <path id="logo_exterior" d="M500 250C500 111.929 388.071 0 250 0C111.929 0 0 111.929 0 250C0 388.071 111.929 500 250 500C388.071 500 500 388.071 500 250Z" fill="#784FFE"></path>
            //     <path id="logo_interior" fillRule="evenodd" clipRule="evenodd" d="M154.338 187.869L330.605 187L288.404 250.6L388 250.118L345.792 312.652L168.382 313.787L211.25 250.633L112 250.595L154.338 187.869Z" fill="white"></path>
            // </svg>
            );
};