import Images_Generator from "./images_generator"
import Parent_of_Grid from './parent_of_grid';
import Vertical_Part from "./vertical_part";

export default function Collection1_Grid()
{
    let Images_URL = Images_Generator()
 

    return(
            <Parent_of_Grid grid_type="collection1">
                    <Vertical_Part stockroom_item="high_tops" text_for_span="Collection 1">
                    
                    </Vertical_Part>
                    {/* <div className="collapsed-stockroom">
                        <img src={Images_URL.high_tops} className="stockroom-images" alt="high-tops"></img>
                        <span className="stockroom-text">Collection 1</span>
                    </div>
                    <div className="hover-sidebar">
                        <div className="stockroom-header">
                            <div className="first-stockroom-item">
                                <img src={Images_URL.daypack} className="stockroom-images" alt="daypack"></img>
                                <span className="stockroom-text" id="daypack-text">Daypack</span>
                            </div>
                            <div className="second-stockroom-item">
                                <img src={Images_URL.high_tops} className="stockroom-images" alt="high-tops"></img>
                                <span className="stockroom-text" id="high-tops-text">High Tops</span>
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
                    </div> */}
            </Parent_of_Grid>
    )
}