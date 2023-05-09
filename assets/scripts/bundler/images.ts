import * as $ from "jquery";

//Note sure what type of "require" is so used the type "any"
function import_all_images(require: any): Record<string, string>
{

  let Images_URL: Record<string, string> = {};
  // console.log(typeof(require))
  // console.log(require)

  require.keys().map((item: string, index: number) => 
  { 

  //Note "Cut_String_Part1" takes out "./stockroom/" and returns the stockroom item with ".jpeg"
  //Example "Cut_String_Part1" returns "kevlar vest.jpeg"
  let Cut_String_Part1 = item.split("/")[2]

  //Note "Cut_String_Part2" takes out ".jpeg" and returns the stockroom item with spaces included, if it's spaced
  //Example "Cut_String_Part2" returns "kevlar vest"
  let Cut_String_Part2 = Cut_String_Part1.split(".")[0]


  //Note Create the key and value pairs
  //Note "Cut_String_Part2" is the key
  //Note "require(item)" is the url
  //Example "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg" which is the "value"
  Images_URL[Cut_String_Part2] = require(item); 


  });

  append_img_src()

  //Note Import all the images that are under the "images" folder included any subdirectories
  //Note Images is a dictionary that holding the path which is a url
  return Images_URL;

  }

function append_img_src()
{
  //Note Select all "img" tags that have a "div" tag as a parent while having a class ending with "item"
  //Note Not sure about the error for "img: any"
  let Img_Src: string[] = $.map($('div[class$="item"] > img'), (img: any)  => img)
  console.log(typeof(Img_Src))
}

export {import_all_images}