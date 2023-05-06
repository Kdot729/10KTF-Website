function import_all_images(require) {
    let images = {};
    
    require.keys().map((item, index) => 
    { 
    //Note "require(item)" is the url
    //Example "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg"
    //Note "item.replace('./', '')" replaces the "./"
    //Example "item" is "./stockroom/cat ear hoodie.jpeg". When calling "replace", it turns into "stockroom/cat ear hoodie.jpeg"
    images[item.replace('./', '')] = require(item); 
    });

    //Note Import all the images that are under the "images" folder included any subdirectories
    //Note Images is a dictionary that holding the path and url
    //Example stockroom/cat ear hoodie.jpeg: "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg"
    //Note Key is "stockroom/cat ear hoodie.jpeg". Value is "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg"
    return images;
  }

export {import_all_images}