import { Lowercase_All_NFTs } from "../../../type_aliases/nft";
import { Available_NFT_Websites } from "../../../type_aliases/tooltip/website";

type JPEG_Extension = "jpeg"
type SVG_Extension = "svg"
type File_Extensions = JPEG_Extension | SVG_Extension

type Base_Path_to_Bundled_Images = `http://127.0.0.1:8000/static/`;

type Map_Images_Path<Image extends Lowercase_All_NFTs | Available_NFT_Websites, 
    Extension extends File_Extensions> =  {[Property in Image]: `${Base_Path_to_Bundled_Images}${Image}.${Extension}`}

export interface Emtpy_Dictionary 
{
    [key: string]: string;
};

type NFT_Images = {[Property in Lowercase_All_NFTs]: `${Base_Path_to_Bundled_Images}${Property}.jpeg`}

type Website_SVG = {[Property in Available_NFT_Websites]: `${Base_Path_to_Bundled_Images}${Property}.svg`;}

export function Generate_Images(File_Extension_of_Image: File_Extensions): NFT_Images | Website_SVG
{
    var Webpack_Image_Function: __WebpackModuleApi.RequireContext;
    if (File_Extension_of_Image == "jpeg")
    {
        //Note ? means zero or one occurrences of the preceding element
        //Example jpg or jpeg
        Webpack_Image_Function= require.context('../../../../images/stockroom/', true, /\.(png|jpe?g)$/);
    }
    else if (File_Extension_of_Image == "svg")
    {
        Webpack_Image_Function = require.context('../../../../images/logo/', true, /\.(svg)$/);
    };

    let Images_URL: Emtpy_Dictionary = {};
    Webpack_Image_Function.keys()
                            .map((Relative_Image_Path: string) => 
                            { 
                                let Image_Name_with_File_Extension = Relative_Image_Path.split("/")[1];

                                //Note If it's spaced, Replace all spaces with a dash
                                //Example "kevlar vest" would be "kevlar_vest"
                                let Image_Name_without_File_Extension = Image_Name_with_File_Extension.split(".")[0].replace(/\s+/g,"_");

                                //Note Create the key and value pairs
                                //Note Image_Name_without_File_Extension is the key
                                //Note Webpack_Image_Function(Relative_Image_Path) is the url
                                Images_URL[Image_Name_without_File_Extension] = Webpack_Image_Function(Relative_Image_Path); 

                            });
        return Images_URL as (NFT_Images | Website_SVG);
};
