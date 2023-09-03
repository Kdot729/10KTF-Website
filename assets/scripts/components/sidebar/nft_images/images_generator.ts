type Base_Path_to_Images_Bundled = `http://127.0.0.1:8000/static/${string}`;
type Path_to_NFT_Images = `${Base_Path_to_Images_Bundled}.jpeg`
type Path_to_Website_Icons = `${Base_Path_to_Images_Bundled}.svg`

interface Emtpy_Dictionary 
{
    [key: string]: string;
};
interface NFT_Images
{
    [NFT_Key: string]: Path_to_NFT_Images;
    cat_ear_hoodie: Path_to_NFT_Images;
    combat_boots: Path_to_NFT_Images;
    combat_helmet: Path_to_NFT_Images;
    comfy_hoodie: Path_to_NFT_Images;
    daypack: Path_to_NFT_Images
    flamethrower: Path_to_NFT_Images;
    fomo_sword: Path_to_NFT_Images;
    g_tag: Path_to_NFT_Images;
    high_tops: Path_to_NFT_Images;
    kevlar_vest: Path_to_NFT_Images;
    pilot_helmet: Path_to_NFT_Images;
    scissor: Path_to_NFT_Images;
    snapback: Path_to_NFT_Images;
    sock_full_of_doorknobs: Path_to_NFT_Images;
    socks: Path_to_NFT_Images;
    tape: Path_to_NFT_Images;
    thimble: Path_to_NFT_Images;
};

interface Website_SVG
{
    [Website_Key: string]: Path_to_Website_Icons;
    etherscan: Path_to_Website_Icons;
    opensea: Path_to_Website_Icons;
    nftgo: Path_to_Website_Icons;
    flip: Path_to_Website_Icons;
};

type Available_File_Extension_of_Image = "jpeg" | "svg";

export function Testing_Images_Generator(File_Extension_of_Image: Available_File_Extension_of_Image): NFT_Images | Website_SVG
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
