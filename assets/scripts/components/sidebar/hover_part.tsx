import Images_Generator from "./images_generator"

function Hover_Part()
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

export default function Tools_of_Hover_Part(properties: any)
{
    let Images_URL = Images_Generator()
    let Storing_Numbers = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh"]

    let Tools_Hover_Element = properties.tools.map(function(tool: string, index: number)
                                                    {
                                                        //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
                                                        //Note Remeber when indexing "Images_URL" there's a "_"
                                                        let Value_of_Alternate = tool.replaceAll('_', '-')
                                                        let Value_of_Text = tool.replaceAll('_', ' ')
                                                        let Value_of_ID = `${Value_of_Alternate}-text`

                                                        //Note "charAt(0).toUpperCase()" capitalizes the first letter
                                                        //Note "slice(1)" takes the rest of the word after the first letter
                                                        let Capitalized_Word = Value_of_Text.charAt(0).toUpperCase() + Value_of_Text.slice(1)
                                                        return (
                                                                <div className={`${Storing_Numbers[index]}-stockroom-item`}>
                                                                    <img src={Images_URL[tool]} className="stockroom-images" alt={Value_of_Alternate}></img>
                                                                    <span className="stockroom-text" id={Value_of_ID}>{Capitalized_Word}</span>
                                                                </div>
                                                        );
                                                    })
    return(
            <div className="hover-sidebar">
                <div className="stockroom-header">
                    {Tools_Hover_Element}
                {/* <div className="first-stockroom-item">
                    <img src={Images_URL.daypack} className="stockroom-images" alt="daypack"></img>
                    <span className="stockroom-text" id="daypack-text">Daypack</span>
                </div>
                <div className="second-stockroom-item">
                    <img src={Images_URL.high_tops} className="stockroom-images" alt="high-tops"></img>
                    <span className="stockroom-text" id="high-tops-text">High Tops</span>
                </div> */}
                </div>
            </div>
    )
}