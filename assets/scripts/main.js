import $ from 'jquery';
import * as d3 from 'd3';
import {import_all_images} from "./bundler/images.ts"

$(document).ready(function() 
{


    
    // //Note Import all the images that are under the "images" folder included any subdirectories
    const images = import_all_images(require.context('../images/', true, /\.(png|jpe?g|svg)$/));
    // const images = import_all_images();
    console.table(images)

});