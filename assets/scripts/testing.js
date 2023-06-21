import React, { Component } from "react";
import { render } from "react-dom"
import * as $ from "jquery";

export default function App()
{

       return(<h1>Testing react Code</h1>
        // <div id="sidebar" class="collapsed-sidebar">

    //     //Organization Arrow Grid
    //     <div id="arrow-header" class="collapsed-arrow-header">
    //         <button id="arrow-button" class="button-style">
    //             <i id="arrow" class="fas fa-angles-right arrow-sizing"></i>
    //         </button>
    //         <span class="stockroom-text" style="display: none;">Collapse</span>
    
    //     </div>
    //     //Organization Arrow Grid
    
    //     //Organization Tools Grid
    //     <div class="collapsed-tool-grid" id="tool-grid">
    //         <div class="collapsed-stockroom" id="abc">
                
    //             //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //             <img class="stockroom-images" alt="tape"></img>
    
    //             //Note Need to do inline css for display or it won't work
    //             <span class="stockroom-text" style="display: none;">Tools</span>
    //         </div>
    //         <div class="hover-sidebar">
    //             <div class="stockroom-header">
    //                 <div class="first-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="thimble"></img>
                        
    //                     <span class="stockroom-text" id="thimble-text">Thimble</span>
    //                 </div>
    //                 <div class="second-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="scissor"></img>
    
    //                     <span class="stockroom-text" id="scissor-text">Scissor</span>
    //                 </div>
    //                 <div class="third-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="tape"></img>
    
    //                     <span class="stockroom-text" id="tape-text">Tape</span>
    //                 </div>
    //             </div>
    //             <div class="stockroom-graphs">
    //                 <div class="scatter-layer">
    //                     <span>Scatter</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Basic</a>
    //                     </div>
    //                 </div>
    //                 <div class="bar-layer">
    //                     <span>Bar</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Volume</a>
    //                         <a target="_blank">Transactions</a>
    //                     </div>
    //                 </div>
    //                 <div class="heatmap-layer">
    //                     <span>Heatmap</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Heatmap</a>
    //                     </div>
    //                 </div>
    
                    
    //             </div>
    //         </div>
    //     </div> 
    //     //Organization Tools Grid
    
    
    //     //Organization Collection 1 Grid
    //     <div class="collapsed-collection1-grid" id="collection1-grid">
    //         <div class="collapsed-stockroom">
    
    //             //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //             <img class="stockroom-images" alt="high-tops"></img>
                
    //             //Note Need to do inline css for display or it won't work
    //             <span class="stockroom-text" style="display: none;">Collection 1</span>
    //         </div>
    //         <div class="hover-sidebar">
    //             <div class="stockroom-header">
    //                 <div class="first-stockroom-item">
                        
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="daypack"></img>
                        
    //                     <span class="stockroom-text" id="daypack-text">Daypack</span>
    //                 </div>
    //                 <div class="second-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="high-tops"></img>
    
    //                     <span class="stockroom-text" id="high-tops-text">High Tops</span>
    //                 </div>
    //             </div>
    //             <div class="stockroom-graphs">
    //                 <div class="scatter-layer">
    //                     <span>Scatter</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Basic</a>
    //                     </div>
    //                 </div>
    //                 <div class="bar-layer">
    //                     <span>Bar</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Volume</a>
    //                         <a target="_blank">Transactions</a>
    //                     </div>
    //                 </div>
    //             </div>
    //         </div>
    //     </div> 
    //     //Organization Collection 1 Grid
    
    //     //Organization Collection 2 Grid
    //     <div class="collapsed-collection2-grid" id="collection2-grid">
    //         <div class="collapsed-stockroom">
    
    //             //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //             <img class="stockroom-images" alt="cat-ear-hoodie"></img>
    
    //             //Note Need to do inline css for display or it won't work
    //             <span class="stockroom-text" style="display: none;">Collection 2</span>
    //         </div>
    //         <div class="hover-sidebar">
    //             <div class="stockroom-header">
    //                 <div class="first-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="socks"></img>
    
    //                     <span class="stockroom-text" id="socks-text">Socks</span>
    //                 </div>
    //                 <div class="second-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="snapback"></img>
    
    //                     <span class="stockroom-text" id="snapback-text">Snapback</span>
    //                 </div>
    //                 <div class="third-stockroom-item">
       
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="five-panel"></img>
    
    //                     <span class="stockroom-text" id="five-panel-text">Five Panel</span>
    //                 </div>
    //                 <div class="fourth-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="comfy-hoodie"></img>
    
    //                     <span class="stockroom-text" id="comfy-hoodie-text">Comfy Hoodie</span>
    //                 </div>
    //                 <div class="fifth-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="cat-ear-hoodie"></img>
    
    //                     <span class="stockroom-text" id="cat-ear-hoodie-text">Cat Ear Hoodie</span>
    //                 </div>
    //             </div>
    //             <div class="stockroom-graphs">
    //                 <div class="scatter-layer">
    //                     <span>Scatter</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Basic</a>
    //                     </div>
    //                 </div>
    //                 <div class="bar-layer">
    //                     <span>Bar</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Volume</a>
    //                         <a target="_blank">Transactions</a>
    //                     </div>
    //                 </div>
    //             </div>
    //         </div>
    //     </div> 
    //     //Organization Collection 2 Grid
    
    //     //Organization Collection 3 Grid
    //     <div class="collapsed-collection3-grid" id="collection3-grid">
    //         <div class="collapsed-stockroom">
    
    //             //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //             <img class="stockroom-images" alt="combat-boots"></img>
    
    //             //Note Need to do inline css for display or it won't work
    //             <span class="stockroom-text" style="display: none;">Collection 3</span>
    //         </div>
    //         <div class="hover-sidebar">
    //             <div class="stockroom-header">
    //                 <div class="first-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="combat-helmet"></img>
    
    //                     <span class="stockroom-text" id="combat-helmet-text">Combat Helmet</span>
    //                 </div>
    //                 <div class="second-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="kevlar-vest"></img>
    
    //                     <span class="stockroom-text" id="kevlar-vest-text">Kevlar Vest</span>
    //                 </div>
    //                 <div class="third-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="pilot-helmet"></img>
    
    //                     <span class="stockroom-text" id="pilot-helmet-text">Pilot Helmet</span>
    //                 </div>
    //                 <div class="fourth-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="sock-full-of-doorknobs"></img>
                        
    //                     <span class="stockroom-text" id="sock-full-of-doorknobs-text">Sock Full of Doorknobs</span>
    //                 </div>
    //                 <div class="fifth-stockroom-item">
    
    //                     //Note id and text are different because there's parenthesis
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="fomo-sword"></img>
    
    //                     <span class="stockroom-text" id="foamo-sword-text">Fo(a)mo Sword</span>
    //                 </div>
    //                 <div class="sixth-stockroom-item">
                        
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="flamethrower"></img>
    
    //                     <span class="stockroom-text" id="flamethrower-text">Flamethrower</span>
    //                 </div>
    //                 <div class="seventh-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="combat-boots"></img>
    
    //                     <span class="stockroom-text" id="combat-boots-text">Combat Boots</span>
    //                 </div>
    //             </div>
    //             <div class="stockroom-graphs">
    //                 <div class="scatter-layer">
    //                     <span>Scatter</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Basic</a>
    //                     </div>
    //                 </div>
    //                 <div class="bar-layer">
    //                     <span>Bar</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Volume</a>
    //                         <a target="_blank">Transactions</a>
    //                     </div>
    //                 </div>
    //             </div>
    //         </div>
    //     </div> 
    //     //Organization Collection 3 Grid
    
    //     //Organization Misc Grid
    //     <div class="collapsed-misc-grid" id="misc-grid">
    //         <div class="collapsed-stockroom">
    
    //             //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //             <img class="stockroom-images" alt="g-tag"></img>
    
    //             //Note Need to do inline css for display or it won't work
    //             <span class="stockroom-text" style="display: none;">Misc</span>
    //         </div>
    //         <div class="hover-sidebar">
    //             <div class="stockroom-header">
    //                 <div class="first-stockroom-item">
    
    //                     //Note 2 dots because we inherit from "base.html" which means we reference from that file
    //                     <img class="stockroom-images" alt="g-tag"></img>
                        
    //                     <span class="stockroom-text" id="g-tag-text">G Tag</span>
    //                 </div>
    //             </div>
    //             <div class="stockroom-graphs">
    //                 <div class="scatter-layer">
    //                     <span>Scatter</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Basic</a>
    //                     </div>
    //                 </div>
    //                 <div class="bar-layer">
    //                     <span>Bar</span>
    //                     <div class="graph-links">
    //                         <a target="_blank">Volume</a>
    //                         <a target="_blank">Transactions</a>
    //                     </div>
    //                 </div>
    //             </div>
    //         </div>
    //     </div> 
    //     //Organization Misc Grid
    
    // </div>
    
    )

}
