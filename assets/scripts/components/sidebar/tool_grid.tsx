

export default function Tool_Grid()

{
    let images = require.context('../images/', true, /\.(png|jpe?g|svg)$/);
    return(
            <div className="collapsed-tool-grid" id="tool-grid">
                    <div className="collapsed-stockroom">
                        
                        
                        <img className="stockroom-images" alt="tape"></img>


                        <span className="stockroom-text" style={{display: "none"}}>Tools</span>
                    </div>
                    <div className="hover-sidebar">
                        <div className="stockroom-header">
                            <div className="first-stockroom-item">

                                
                                <img className="stockroom-images" alt="thimble"></img>
                                
                                <span className="stockroom-text" id="thimble-text">Thimble</span>
                            </div>
                            <div className="second-stockroom-item">

                                
                                <img className="stockroom-images" alt="scissor"></img>

                                <span className="stockroom-text" id="scissor-text">Scissor</span>
                            </div>
                            <div className="third-stockroom-item">

                                
                                <img className="stockroom-images" alt="tape"></img>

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