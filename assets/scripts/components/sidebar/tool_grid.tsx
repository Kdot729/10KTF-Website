

export default function Tool_Grid()

{
    let images = require.context('../../../images/', true, /\.(png|jpe?g|svg)$/);
    let Images_URL: Record<string, string> = {};

    images.keys().map((item: string, index: number) => 
    { 

    //Note "Cut_String_Part1" takes out "./stockroom/" and returns the stockroom item with ".jpeg"
    //Example "Cut_String_Part1" returns "kevlar vest.jpeg"
    let Cut_String_Part1 = item.split("/")[2];

    //Note "Cut_String_Part2" takes out ".jpeg" and returns the stockroom item with spaces included, if it's spaced
    //Note Replace all spaces with a dash
    //Example "Cut_String_Part2" returns "kevlar vest"
    let Cut_String_Part2 = Cut_String_Part1.split(".")[0].replace(/\s+/g,"-");

    //Note Create the key and value pairs
    //Note "Cut_String_Part2" is the key
    //Note "require(item)" is the url
    //Example "http://127.0.0.1:8000/static/b768d4eb770945db8ee2.jpeg" which is the "value"
    Images_URL[Cut_String_Part2] = images(item); 

    });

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