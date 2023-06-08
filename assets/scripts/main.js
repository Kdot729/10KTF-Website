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
import {Initialize_Graph} from "./create/initialize.ts"
import {Sidebar_Dimensions} from "./sidebar/testing_screen.ts"
//TODO uncomment import to test "react"
// import App from "./testing.js"

$(document).ready(function() 
{   

    Initialize_Graph();

    //Note Import the all the icons
    library.add(fas, far, fab); 

    //Note Automatically find any <i> tags in the page and replace those with <svg> elements
    dom.i2svg(); 

    // //Note Import all the images that are under the "images" folder included any subdirectories
    let images = Create_Img_Src(require.context('../images/', true, /\.(png|jpe?g|svg)$/));
    
    // //Note Selects all "divs tag" ending with "item"
    $("div[class$='item']").on("mouseenter", function(event) 
    {
        //Note "event.currentTarget" is the "outer" element. "event.currentTarget" is the same as "$(this)"
        Hovering_Over_Sidebar($(event.currentTarget));
    });


    $("#arrow-button").on("click", function(event) 
    {
        Trigger_Sidebar();

        //Note Empty the svg so we can reposition it
        $("svg").empty()
        Initialize_Graph();

        //Note Need to relaod the dom, so the "icons" are replaced
        dom.i2svg();
    });

    //! Testing---------------------------------
    // class App extends Component
    // {
    //     constructor(props)
    //     {
    //         super(props);
    //     }
    
    //     render()
    //     {
    //         return <h1>Testing react Code</h1>
    //     }
    // }


    // render(<App />, $("#testing"))

    // let Sidebar_Object = Sidebar_Dimensions.Determine_Sidbar()["Sidebar_Dimensions"];
    // console.table(Sidebar_Object)

});

