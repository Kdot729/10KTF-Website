import $ from 'jquery';
import * as d3 from 'd3';
//TODO Need to import all the images with the statement below
// import TestImage from '../images/cat ear hoodie.jpeg';

$(document).ready(function() 
{
    let rare = "string"
    console.log("ready!");
    console.log(rare);


    // function importAll(r) {
    //     console.log(r.keys().forEach(r))
    //   }
    // //   assets\images\stockroom
    // let k = importAll(require.context('../images/stockroom', false, /\.jpg\.svg\.png$/))

    function importAll(r) {
      let images = {};
      r.keys().map((item, index) => { images[item.replace('./', '')] = r(item); 
    });
    // console.log(images)
      return images;
    }
    
    //Note Import all the images that are under the "images" folder included any subdirectories
    const images = importAll(require.context('../images/', true, /\.(png|jpe?g|svg)$/));
    console.log(images)

});