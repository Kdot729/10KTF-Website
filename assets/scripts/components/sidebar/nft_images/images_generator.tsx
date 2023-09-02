interface NFT_Images
{
    [NFT_Key: string]: string;
    cat_ear_hoodie: string;
    combat_boots: string;
    combat_helmet: string;
    comfy_hoodie: string;
    daypack: string
    flamethrower: string;
    fomo_sword: string;
    g_tag: string;
    high_tops: string;
    kevlar_vest: string;
    pilot_helmet: string;
    scissor: string;
    snapback: string;
    sock_full_of_doorknobs: string;
    socks: string;
    tape: string;
    thimble: string;
};

interface Emtpy_Dictionary 
{
    [key: string]: string;
};


export default function Images_Generator(): NFT_Images
{
    let Webpack_Image_Function: __WebpackModuleApi.RequireContext = require.context('../../../../images/', true, /\.(png|jpe?g|svg)$/);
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
                                //Example "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg" which is the "value"
                                Images_URL[Cut_String_Part2] = Webpack_Image_Function(Relative_Image_Path); 

                            });
    return Images_URL as NFT_Images;
};

export function Images_Generator_SVG(): NFT_Images
{
    let Webpack_Image_Function: __WebpackModuleApi.RequireContext = require.context('../../../../images/', true, /\.(svg)$/);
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
                                //Example "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg" which is the "value"
                                Images_URL[Cut_String_Part2] = Webpack_Image_Function(Relative_Image_Path); 

                            });
    return Images_URL as NFT_Images;
};
