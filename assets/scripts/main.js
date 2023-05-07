import $ from 'jquery';
import * as d3 from 'd3';
import {import_all_images} from "./bundler/images.ts"
import "../styles/main.css"

$(document).ready(function() 
{


    
    // //Note Import all the images that are under the "images" folder included any subdirectories
    let images = import_all_images(require.context('../images/', true, /\.(png|jpe?g|svg)$/));
    // let images = import_all_images();
    console.table(images)

});