export default function Collection3_Grid()
{
    return(
            <div className="collapsed-collection3-grid" id="collection3-grid">
            <div className="collapsed-stockroom">


                <img className="stockroom-images" alt="combat-boots"></img>


                <span className="stockroom-text" style={{display: "none"}}>Collection 3</span>
            </div>
            <div className="hover-sidebar">
                <div className="stockroom-header">
                    <div className="first-stockroom-item">


                        <img className="stockroom-images" alt="combat-helmet"></img>

                        <span className="stockroom-text" id="combat-helmet-text">Combat Helmet</span>
                    </div>
                    <div className="second-stockroom-item">


                        <img className="stockroom-images" alt="kevlar-vest"></img>

                        <span className="stockroom-text" id="kevlar-vest-text">Kevlar Vest</span>
                    </div>
                    <div className="third-stockroom-item">


                        <img className="stockroom-images" alt="pilot-helmet"></img>

                        <span className="stockroom-text" id="pilot-helmet-text">Pilot Helmet</span>
                    </div>
                    <div className="fourth-stockroom-item">


                        <img className="stockroom-images" alt="sock-full-of-doorknobs"></img>
                        
                        <span className="stockroom-text" id="sock-full-of-doorknobs-text">Sock Full of Doorknobs</span>
                    </div>
                    <div className="fifth-stockroom-item">


                        <img className="stockroom-images" alt="fomo-sword"></img>

                        <span className="stockroom-text" id="foamo-sword-text">Fo(a)mo Sword</span>
                    </div>
                    <div className="sixth-stockroom-item">
                        

                        <img className="stockroom-images" alt="flamethrower"></img>

                        <span className="stockroom-text" id="flamethrower-text">Flamethrower</span>
                    </div>
                    <div className="seventh-stockroom-item">


                        <img className="stockroom-images" alt="combat-boots"></img>

                        <span className="stockroom-text" id="combat-boots-text">Combat Boots</span>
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
            </div> 
    )
}