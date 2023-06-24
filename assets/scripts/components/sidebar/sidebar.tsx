import Arrow_Grid from "./arrow_grid"
// import Tool_Grid from "./tool_grid"
import Collection1_Grid from "./collection1_grid"
import Collection2_Grid from "./collection2_grid"
import Collection3_Grid from "./collection3_grid"
import Misc_Grid from "./misc_grid"
import {createContext, useContext, useState} from "react";
import Images_Generator from "./images_generator"
import "../../../styles/main.css"

let Images_URL = Images_Generator()
let Images_Context = createContext();

export default function Sidebar()
{


    return(
       <div id="sidebar" className="collapsed-sidebar">
        <Images_Context.Provider value={ Images_URL }>
        <Arrow_Grid />

        <Tool_Grid />
        {/* <Collection1_Grid />
        <Collection2_Grid />
        <Collection3_Grid />
        <Misc_Grid /> */}
        </Images_Context.Provider>


       
       </div>

    )


}

function Tool_Grid()

{

    let Images_URL = useContext(Images_Context) as Record<string, string>
    console.table(Images_URL)

    return(
            <div className="collapsed-tool-grid" id="tool-grid">
                    <div className="collapsed-stockroom">
                        
                        
                        <img src={Images_URL.tape} className="stockroom-images" alt="tape"></img>


                        <span className="stockroom-text" style={{display: "none"}}>Tools</span>
                    </div>
                    <div className="hover-sidebar">
                        <div className="stockroom-header">
                            <div className="first-stockroom-item">

                                
                                <img src={Images_URL.thimble} className="stockroom-images" alt="thimble"></img>
                                
                                <span className="stockroom-text" id="thimble-text">Thimble</span>
                            </div>
                            <div className="second-stockroom-item">

                                
                                <img src={Images_URL.scissor} className="stockroom-images" alt="scissor"></img>

                                <span className="stockroom-text" id="scissor-text">Scissor</span>
                            </div>
                            <div className="third-stockroom-item">

                                
                                <img src={Images_URL.tape} className="stockroom-images" alt="tape"></img>

                                <span className="stockroom-text" id="tape-text">Tape</span>
                            </div>
                        </div>
                        <div className="stockroom-graphs">
                            <div className="scatter-layer">
                                <span>Scatter</span>
                                <div className="graph-links">
                                    <a target="_blank">Basic</a>
                                </div>
                            </div>
                            <div className="bar-layer">
                                <span>Bar</span>
                                <div className="graph-links">
                                    <a target="_blank">Volume</a>
                                    <a target="_blank">Transactions</a>
                                </div>
                            </div>
                            <div className="heatmap-layer">
                                <span>Heatmap</span>
                                <div className="graph-links">
                                    <a target="_blank">Heatmap</a>
                                </div>
                            </div>

                            
                        </div>
                    </div>
            </div> 
    )
}

