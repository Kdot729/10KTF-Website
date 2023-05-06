import $ from 'jquery';
import * as d3 from 'd3';


$(document).ready(function() 
{


    function importAll(r) {
      let images = {};
      r.keys().map((item, index) => 
      { 
        // console.log(item)
        images[item.replace('./', '')] = r(item);
        // console.table(item.replace('./', '')) 
      });
    // console.log(images)
      return images;
    }
    
    // //Note Import all the images that are under the "images" folder included any subdirectories
    const images = importAll(require.context('../images/', true, /\.(png|jpe?g|svg)$/));
    console.log(images)

});