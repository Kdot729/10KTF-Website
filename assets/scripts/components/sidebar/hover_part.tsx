import Images_Generator from "./images_generator"

export default function Hover_Part()
{
    let Images_URL = Images_Generator()
    return(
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
            </div> 
    )
}

function Tools_of_Hover_Part(properties: any)
{
    let Tools_Hover_Element = properties.tools.map(function(tool)
    {
            return (
                    <div className="first-stockroom-item">
                        <img src={Images_URL.daypack} className="stockroom-images" alt="daypack"></img>
                        <span className="stockroom-text" id="daypack-text">Daypack</span>
                    </div>
            );
    })
    return(
        <div className="stockroom-header">

        {/* <div className="first-stockroom-item">
            <img src={Images_URL.daypack} className="stockroom-images" alt="daypack"></img>
            <span className="stockroom-text" id="daypack-text">Daypack</span>
        </div>
        <div className="second-stockroom-item">
            <img src={Images_URL.high_tops} className="stockroom-images" alt="high-tops"></img>
            <span className="stockroom-text" id="high-tops-text">High Tops</span>
        </div> */}
    </div>
    )
}