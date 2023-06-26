// import {createRef} from "react"

// //Questionable Not sure what type "require" is so used the type "any"
// export default function Create_Img_Src(require: any): Record<string, string>
// {

//   let Images_URL: Record<string, string> = {};

//   require.keys().map((item: string, index: number) => 
//   { 

//   //Note "Cut_String_Part1" takes out "./stockroom/" and returns the stockroom item with ".jpeg"
//   //Example "Cut_String_Part1" returns "kevlar vest.jpeg"
//   let Cut_String_Part1 = item.split("/")[2];

//   //Note "Cut_String_Part2" takes out ".jpeg" and returns the stockroom item with spaces included, if it's spaced
//   //Note Replace all spaces with a dash
//   //Example "Cut_String_Part2" returns "kevlar vest"
//   let Cut_String_Part2 = Cut_String_Part1.split(".")[0].replace(/\s+/g,"-");

//   //Note Create the key and value pairs
//   //Note "Cut_String_Part2" is the key
//   //Note "require(item)" is the url
//   //Example "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg" which is the "value"
//   Images_URL[Cut_String_Part2] = require(item); 

//   });

//   Append_Img_Src(Images_URL)

//   //Note Import all the images that are under the "images" folder included any subdirectories
//   //Note Images is a dictionary that holding the path which is a url
//   return Images_URL;

//   }

// function Append_Img_Src(Images_URL: Record<string, string>)
// {

//   //Note Select all "img" tags that have a "div" tag as a parent while having a class ending with "item"
//   //Note "img" src is source of the image
//   let Img_Src = document.querySelectorAll('collapsed-collection1-grid');



//   // let Img_Src: string[] = $.map($('div[class$="item"] > img'), (img: any)  => img.alt);

//   // //Note Loop through all the "Img_Src" and change the images "src" to its corresponding picture
//   // for(let i=0; i < Img_Src.length; i++)
//   // {
//   //   $(`img[alt~=${Img_Src[i]}]`).attr("src", Images_URL[Img_Src[i]]);
//   // }
// }
