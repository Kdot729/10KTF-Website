import { All_Lowercase_Space_NFTs, All_Lowercase_Underscore_NFTs } from "../../../type_aliases/nft";
import { Available_NFT_Websites } from "../../../type_aliases/tooltip/website";

type JPEG_Extension = ".jpeg"
type SVG_Extension = ".svg"
type File_Extensions = JPEG_Extension | SVG_Extension
type Current_Dictionary = "./"
type Empty_String = ""

type Bundled_Images_Path = `http://127.0.0.1:8000/static/`;

type All_Images_Name = All_Lowercase_Underscore_NFTs | Available_NFT_Websites | All_Lowercase_Space_NFTs
type All_Starting_Path = Bundled_Images_Path | Empty_String | Current_Dictionary

type Map_Images_Path<Starting_Path extends All_Starting_Path, 
    Image_Name extends All_Images_Name, 
    Extension extends File_Extensions> = {[Property in Image_Name]: `${Starting_Path}${Image_Name}${Extension}`}

type Dictionary_Index_Signature = {[key: string]: string}

type NFT_Images = Map_Images_Path<Bundled_Images_Path, All_Lowercase_Underscore_NFTs, JPEG_Extension>
type Website_SVG = Map_Images_Path<Bundled_Images_Path, Available_NFT_Websites, SVG_Extension>
type Images_Dictionary = NFT_Images | Website_SVG

type NFT_File_Name = Map_Images_Path<Empty_String, All_Lowercase_Space_NFTs, JPEG_Extension>
type Website_File_Name = Map_Images_Path<Empty_String, All_Lowercase_Space_NFTs, SVG_Extension>
type File_Names = NFT_File_Name | Website_File_Name

type NFT_Relative_Path = Map_Images_Path<Current_Dictionary, All_Lowercase_Space_NFTs, JPEG_Extension>
type Website_Relative_Path = Map_Images_Path<Current_Dictionary, Available_NFT_Websites, SVG_Extension>
type All_Relative_Paths = NFT_Relative_Path | Website_Relative_Path

type Images_Key = All_Lowercase_Underscore_NFTs | Available_NFT_Websites

type NFT_Images_URL = NFT_Images[keyof NFT_Images]
type Website_SVG_URL = Website_SVG[keyof Website_SVG]
type URLs = NFT_Images_URL | Website_SVG_URL

type All_Spaced_Words = All_Lowercase_Space_NFTs | Available_NFT_Websites

export const Generate_Images = <Images extends Images_Dictionary, Filename extends File_Names, Spaced_Word extends All_Spaced_Words, Relative_Path extends All_Relative_Paths>(File_Extension_of_Image: File_Extensions): Images =>
{
    var Webpack_Image_Function: __WebpackModuleApi.RequireContext;
    if (File_Extension_of_Image == ".jpeg")
    {
        //Note ? means zero or one occurrences of the preceding element
        //Example jpg or jpeg
        Webpack_Image_Function= require.context('../../../../images/stockroom/', true, /\.(png|jpe?g)$/);
    }
    else if (File_Extension_of_Image == ".svg")
    {
        Webpack_Image_Function = require.context('../../../../images/logo/', true, /\.(svg)$/);
    };

    const Images_URL: Dictionary_Index_Signature = {};
    Webpack_Image_Function.keys()
                            .map((Relative_Image_Path: Relative_Path extends All_Relative_Paths ? string : never) => 
                            { 
                                const Image_Name_with_File_Extension = Relative_Image_Path.split("/")[1] as Filename extends File_Names ? string : never;

                                const Space_Image_Name = Image_Name_with_File_Extension.split(".")[0] as Spaced_Word

                                const Underscore_Image_Name = Space_Image_Name.replace(/\s+/g,"_") as keyof Images extends Images_Key ? keyof Images : never 

                                const URL = Webpack_Image_Function(Relative_Image_Path) as Images[keyof Images] extends URLs ? Images[keyof Images] : never; 
                                
                                Images_URL[Underscore_Image_Name] = URL

                            });
        return Images_URL as Images;
};  

export const NFT_Images_URL = Generate_Images<NFT_Images, NFT_File_Name, All_Lowercase_Space_NFTs, NFT_Relative_Path>(".jpeg");