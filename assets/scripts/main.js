import * as $ from "jquery";
import * as d3 from 'd3';
import {Create_Img_Src} from "./bundler/images.ts"
import "../styles/main.css"
import { library, dom } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import {Hovering_Over_Sidebar} from "./sidebar/hover.ts"
import {Trigger_Sidebar} from "./sidebar/interact"
import {Initialize_Graph} from "./implementation/initialize.ts"
import React from 'react';
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";


// const rootElement = document.getElementById("root");
// const root = createRoot(rootElement);

// root.render(
//   <StrictMode>
//     <App />
//   </StrictMode>
// );

//TODO uncomment import to test "react"
import App from "./testing.tsx"

$(document).ready(function() 
{   

    //! Testing
    //Note $("#testing")[0] returns a HTML DOM Object
    //Note $("#testing") returns a jQuery Object
    let HTML_Dom_Object = $("#testing")[0]
    let root = createRoot(HTML_Dom_Object)
    root.render(<StrictMode>
        <App />
      </StrictMode>)
    //! Testing

    // Initialize_Graph();

    // //Note Import the all the icons
    // library.add(fas, far, fab); 

    // //Note Automatically find any <i> tags in the page and replace those with <svg> elements
    // dom.i2svg(); 

    // // //Note Import all the images that are under the "images" folder included any subdirectories
    // let images = Create_Img_Src(require.context('../images/', true, /\.(png|jpe?g|svg)$/));
    
    // // //Note Selects all "divs tag" ending with "item"
    // $("div[class$='item']").on("mouseenter", function(event) 
    // {
    //     //Note "event.currentTarget" is the "outer" element. "event.currentTarget" is the same as "$(this)"
    //     Hovering_Over_Sidebar($(event.currentTarget));
    // });


    // $("#arrow-button").on("click", function(event) 
    // {
    //     Trigger_Sidebar();

    //     //Note Empty the svg so we can reposition it
    //     $("svg").empty()
    //     Initialize_Graph();

    //     //Note Need to relaod the dom, so the "icons" are replaced
    //     dom.i2svg();
    // });



});

