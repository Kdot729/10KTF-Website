//Note sure what type of "require" is so used the type "any"
function import_all_images(require: any): Record<string, string>
{

  let images: Record<string, string> = {};
  // console.log(typeof(require))
  // console.log(require)

  require.keys().map((item: string, index: number) => 
  { 
  //Note "require(item)" is the url
  //Example "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg" which is the "value"
  //Note "item.replace('./', '')" replaces the "./"
  //Example "item" is "./stockroom/cat ear hoodie.jpeg". When calling "replace", it turns into "stockroom/cat ear hoodie.jpeg" which is the "key"
  images[item.replace('./', '')] = require(item); 
  console.table(item.replace('./', '') )

  });

  //Note Import all the images that are under the "images" folder included any subdirectories
  //Note Images is a dictionary that holding the path and url
  //Example stockroom/cat ear hoodie.jpeg: "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg"
  //Note Key is "stockroom/cat ear hoodie.jpeg". Value is "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg"

  console.log(images["stockroom/cat ear hoodie.jpeg"])
  return images;

  }

export {import_all_images}