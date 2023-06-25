import Images_Generator from "./images_generator"
import Parent_of_Grid from './parent_of_grid';

export default function Collection2_Grid()
{
    let Images_URL = Images_Generator()

    return(
            <Parent_of_Grid grid_type="collection2-grid">
                <div className="collapsed-stockroom">
                    <img src={Images_URL.cat_ear_hoodie} className="stockroom-images" alt="cat-ear-hoodie"></img>
                    <span className="stockroom-text" style={{display: "none"}}>Collection 2</span>
                </div>
                <div className="hover-sidebar">
                    <div className="stockroom-header">
                        <div className="first-stockroom-item">
                            <img src={Images_URL.socks} className="stockroom-images" alt="socks"></img>
                            <span className="stockroom-text" id="socks-text">Socks</span>
                        </div>
                        <div className="second-stockroom-item">
                            <img src={Images_URL.snapback} className="stockroom-images" alt="snapback"></img>
                            <span className="stockroom-text" id="snapback-text">Snapback</span>
                        </div>
                        <div className="third-stockroom-item">
                            <img src={Images_URL.five_panel} className="stockroom-images" alt="five-panel"></img>
                            <span className="stockroom-text" id="five-panel-text">Five Panel</span>
                        </div>
                        <div className="fourth-stockroom-item">
                            <img src={Images_URL.comfy_hoodie} className="stockroom-images" alt="comfy-hoodie"></img>
                            <span className="stockroom-text" id="comfy-hoodie-text">Comfy Hoodie</span>
                        </div>
                        <div className="fifth-stockroom-item">
                            <img src={Images_URL.cat_ear_hoodie} className="stockroom-images" alt="cat-ear-hoodie"></img>
                            <span className="stockroom-text" id="cat-ear-hoodie-text">Cat Ear Hoodie</span>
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
                    </div>
                </div>
            </Parent_of_Grid>
    )
} 