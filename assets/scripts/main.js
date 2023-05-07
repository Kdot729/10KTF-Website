import $ from 'jquery';
import * as d3 from 'd3';
import {import_all_images} from "./bundler/images.ts"
import "../styles/main.css"
import { library, dom } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'


$(document).ready(function() 
{   
    //Note Import the all the icons
    library.add(fas, far, fab) 

    //Note Automatically find any <i> tags in the page and replace those with <svg> elements
    dom.i2svg() 

    
    // //Note Import all the images that are under the "images" folder included any subdirectories
    let images = import_all_images(require.context('../images/', true, /\.(png|jpe?g|svg)$/));
    // let images = import_all_images();
    console.table(images)

});