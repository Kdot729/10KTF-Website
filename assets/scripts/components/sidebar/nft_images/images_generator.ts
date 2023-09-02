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

export function Testing_Images_Generator(file_extension_of_image: string)
{
    var Regex_for_Image;
    var Relative_Path_for_Image;
    switch (file_extension_of_image)
    {
        case "jpeg":
            //Note ? means zero or one occurrences of the preceding element
            //Example jpg or jpeg
            Regex_for_Image = /\.(jpe?g)$/;
            Relative_Path_for_Image = '../../../../images/stockroom/';
        case "svg":
            Regex_for_Image = /\.(svg)$/;
            Relative_Path_for_Image = '../../../../images/logo/';
        
        let Webpack_Image_Function: __WebpackModuleApi.RequireContext = require.context(Relative_Path_for_Image, true, Regex_for_Image);
        let Images_URL: Emtpy_Dictionary = {};
        Webpack_Image_Function.keys()
                                .map((Relative_Image_Path: string) => 
                                { 

                                    //Note "Cut_String_Part1" takes out "./stockroom/" and returns the stockroom NFT with ".jpeg"
                                    //Example "Cut_String_Part1" returns "kevlar vest.jpeg"
                                    let Cut_String_Part1 = Relative_Image_Path.split("/")[2];

                                    //Note "Cut_String_Part2" takes out ".jpeg" and returns the stockroom NFT with spaces included, if it's spaced
                                    //Note Replace all spaces with a dash
                                    //Example "Cut_String_Part2" returns "kevlar_vest"
                                    let Cut_String_Part2 = Cut_String_Part1.split(".")[0].replace(/\s+/g,"_");

                                    //Note Create the key and value pairs
                                    //Note "Cut_String_Part2" is the key
                                    //Note "Webpack_Image_Function(Relative_Image_Path)" is the url
                                    Images_URL[Cut_String_Part2] = Webpack_Image_Function(Relative_Image_Path); 

                                });
        return Images_URL;
    };
    
    let Webpack_Image_Function: __WebpackModuleApi.RequireContext = require.context('../../../../images/', true, /\.(png|jpe?g)$/);
    let Images_URL: Emtpy_Dictionary = {};

    Webpack_Image_Function.keys()
                            .map((Relative_Image_Path: string) => 
                            { 

                                //Note "Cut_String_Part1" takes out "./stockroom/" and returns the stockroom NFT with ".jpeg"
                                //Example "Cut_String_Part1" returns "kevlar vest.jpeg"
                                let Cut_String_Part1 = Relative_Image_Path.split("/")[2];

                                //Note "Cut_String_Part2" takes out ".jpeg" and returns the stockroom NFT with spaces included, if it's spaced
                                //Note Replace all spaces with a dash
                                //Example "Cut_String_Part2" returns "kevlar_vest"
                                let Cut_String_Part2 = Cut_String_Part1.split(".")[0].replace(/\s+/g,"_");

                                //Note Create the key and value pairs
                                //Note "Cut_String_Part2" is the key
                                //Note "Webpack_Image_Function(Relative_Image_Path)" is the url
                                Images_URL[Cut_String_Part2] = Webpack_Image_Function(Relative_Image_Path); 

                            });
    return Images_URL as NFT_Images;
};


export default function Images_Generator(): NFT_Images
{
    let Webpack_Image_Function: __WebpackModuleApi.RequireContext = require.context('../../../../images/', true, /\.(png|jpe?g)$/);
    let Images_URL: Emtpy_Dictionary = {};

    Webpack_Image_Function.keys()
                            .map((Relative_Image_Path: string) => 
                            { 

                                //Note "Cut_String_Part1" takes out "./stockroom/" and returns the stockroom NFT with ".jpeg"
                                //Example "Cut_String_Part1" returns "kevlar vest.jpeg"
                                let Cut_String_Part1 = Relative_Image_Path.split("/")[2];

                                //Note "Cut_String_Part2" takes out ".jpeg" and returns the stockroom NFT with spaces included, if it's spaced
                                //Note Replace all spaces with a dash
                                //Example "Cut_String_Part2" returns "kevlar_vest"
                                let Cut_String_Part2 = Cut_String_Part1.split(".")[0].replace(/\s+/g,"_");

                                //Note Create the key and value pairs
                                //Note "Cut_String_Part2" is the key
                                //Note "Webpack_Image_Function(Relative_Image_Path)" is the url
                                Images_URL[Cut_String_Part2] = Webpack_Image_Function(Relative_Image_Path); 

                            });
    return Images_URL as NFT_Images;
};

interface Website_SVG
{
    [Website_Key: string]: Path_to_Website_Icons;
    etherscan: Path_to_Website_Icons;
    opensea: Path_to_Website_Icons;
};

export function Images_Generator_SVG(): Website_SVG
{
    let Webpack_Image_Function: __WebpackModuleApi.RequireContext = require.context('../../../../images/', true, /\.(svg)$/);
    let Urls_of_Website_SVG: Emtpy_Dictionary = {};

    Webpack_Image_Function.keys()
                            .map((Relative_Image_Path: string) => 
                            { 
                                
                                //Note "Cut_String_Part1" takes out "./logo/" and returns the website with ".svg"
                                //Example "Cut_String_Part1" returns "etherscan.svg"
                                let Cut_String_Part1 = Relative_Image_Path.split("/")[2];

                                //Note "Cut_String_Part2" takes out ".svg" and returns website with spaces included, if it's spaced
                                //Note Replace all spaces with a dash
                                //Example "Cut_String_Part2" returns "etherscan"
                                let Cut_String_Part2 = Cut_String_Part1.split(".")[0].replace(/\s+/g,"_");

                                //Note Create the key and value pairs
                                //Note "Cut_String_Part2" is the key
                                //Note "Webpack_Image_Function(Relative_Image_Path)" is the url
                                Urls_of_Website_SVG[Cut_String_Part2] = Webpack_Image_Function(Relative_Image_Path); 
                            });
    // console.table(Urls_of_Website_SVG)
    return Urls_of_Website_SVG as Website_SVG;
};
