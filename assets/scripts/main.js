import * as d3 from 'd3';
import "../styles/main.css"
import React from 'react';
import ReactDOM from "react-dom/client";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";

import App from "./main.tsx"



  //! Testing
  let Root_Element = document.getElementById("root");
  let Root_Container = createRoot(Root_Element)
  
  Root_Container.render(<StrictMode>
              <App />
            </StrictMode>)

















    // Initialize_Graph();

    // //Note Import the all the icons
    // library.add(fas, far, fab); 

    // //Note Automatically find any <i> tags in the page and replace those with <svg> elements
    // dom.i2svg(); 

    // // //Note Import all the images that are under the "images" folder included any subdirectories

    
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





