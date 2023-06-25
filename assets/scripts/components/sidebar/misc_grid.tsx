import Images_Generator from "./images_generator"
import { ReactNode } from "react";

type ContainerProps = {
    children: ReactNode; //👈 children prop typr
  };

export default function Misc_Grid(props: ContainerProps)
{
    let Images_URL = Images_Generator()

    return(
            <div className="collapsed-misc-grid" id="misc-grid">
                <div className="collapsed-stockroom">
                    <img src={Images_URL.g_tag} className="stockroom-images" alt="g-tag"></img>
                    <span className="stockroom-text" style={{display: "none"}}>Misc</span>
                </div>
                <div className="hover-sidebar">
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
                </div>
                {props.children}
            </div>

    )
}