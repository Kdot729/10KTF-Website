import { Images_Dictionary, File_Names, All_Spaced_Words, All_Relative_Paths, Dictionary_Index_Signature, NFT_Images, NFT_File_Name, NFT_Relative_Path, File_Extensions, Images_Key, URLs } from "../../../type_aliases/images";
import { All_Lowercase_Space_NFTs } from "../../../type_aliases/nft";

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
                            .map((Relative_Image_Path: Relative_Path) => 
                            { 
                                const Image_Name_with_File_Extension = Relative_Image_Path.split("/")[1] as Filename;

                                const Space_Image_Name = Image_Name_with_File_Extension.split(".")[0] as Spaced_Word

                                const Underscore_Image_Name = Space_Image_Name.replace(/\s+/g,"_") as keyof Images extends Images_Key ? keyof Images : never 

                                const URL = Webpack_Image_Function(Relative_Image_Path) as Images[keyof Images] extends URLs ? Images[keyof Images] : never; 
                                
                                Images_URL[Underscore_Image_Name] = URL

                            });
        return Images_URL as Images;
};  

export const NFT_Images_URL = Generate_Images<NFT_Images, NFT_File_Name, All_Lowercase_Space_NFTs, NFT_Relative_Path>(".jpeg");