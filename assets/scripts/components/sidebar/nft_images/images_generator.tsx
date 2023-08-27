export default function Images_Generator(): Record<string, string>
{
    let Webpack_Image_Function: __WebpackModuleApi.RequireContext = require.context('../../../../images/', true, /\.(png|jpe?g|svg)$/);
    let Images_URL: Record<string, string> = {};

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
    
    return Images_URL;

}