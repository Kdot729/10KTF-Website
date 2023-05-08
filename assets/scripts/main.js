import $ from 'jquery';
import * as d3 from 'd3';
import {import_all_images} from "./bundler/images.ts"
import "../styles/main.css"
import { library, dom } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import {hovering_over_sidebar} from "./sidebar/hover.js"
import {Load_Graph, Get_Url_Parameters, Reload_Graph} from "./create/initialize_graphs.js"
import {Trigger_Sidebar} from "./sidebar/sidebar.js"


$(document).ready(function() 
{   
    //Note Import the all the icons
    library.add(fas, far, fab) 

    //Note Automatically find any <i> tags in the page and replace those with <svg> elements
    dom.i2svg() 


    
    // //Note Import all the images that are under the "images" folder included any subdirectories
    let images = import_all_images(require.context('../images/', true, /\.(png|jpe?g|svg)$/));
    // console.table(images)

    //Organization Imported code
    
    //Note Initial loads the graph
    // Load_Graph();

    // //Note Selects all "divs tag" ending with "item"
    $("div[class$='item']").on("mouseenter", function(event) 
    {
        //Note "event.currentTarget" is the "outer" element. "event.currentTarget" is the same as "$(this)"
        hovering_over_sidebar($(event.currentTarget))
    });


    $("#arrow-button").on("click", function(event) 
    {
        //Note id will be the id for the i tag
        // Trigger_Sidebar();
        
        // Reload_Graph();

        $('#arrow').replaceWith('<i class="fas fa-angles-left arrow-sizing"></i>');
        console.log("ok")
        //Note Need to relaod the dom, so the "icons" are replaced
        dom.i2svg()
    });

});