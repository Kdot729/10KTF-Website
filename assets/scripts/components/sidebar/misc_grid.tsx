import Images_Generator from "./images_generator"
import { ReactNode } from "react";
import Parent_of_Grid from "./parent_of_grid";
import Vertical_Part from "./vertical_part";

export default function Misc_Grid()
{   

    let Images_URL = Images_Generator()

    return(
            <Parent_of_Grid grid_type="misc">
                <Vertical_Part stockroom_item="g_tag" text_for_span="Misc">
                
                </Vertical_Part>
                {/* <div className="hover-sidebar">
                    <div className="stockroom-header">
                        <div className="first-stockroom-item">
                            <img src={Images_URL.g_tag} className="stockroom-images" alt="g-tag"></img>
                            <span className="stockroom-text" id="g-tag-text">G Tag</span>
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