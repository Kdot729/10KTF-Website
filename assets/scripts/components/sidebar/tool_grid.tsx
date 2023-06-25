import Images_Generator from "./images_generator"
import {useState} from "react";

export default function Tool_Grid()
{

    let [Tool_Grid_ClassName, Set_Tool_Grid_ClassName] = useState(true)

    let Set_Tool_Grid_ClassName_Arrow_Function = () => 
                                            {
                                                Set_Tool_Grid_ClassName(!Tool_Grid_ClassName)
                                            }
           
    let Images_URL = Images_Generator()
    let Conditional_Statement_for_ClassName = Tool_Grid_ClassName ? "collapsed-tool-grid": "expanded-tool-grid"

    return(
            <div id="tool-grid" className={Conditional_Statement_for_ClassName} onClick={Set_Tool_Grid_ClassName_Arrow_Function}>
                    <div className="collapsed-stockroom">
                        
                        
                        <img src={Images_URL.tape} className="stockroom-images" alt="tape"></img>


                        <span className="stockroom-text">Tools</span>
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